-- Run only in the selected project after inspecting existing tables.
-- No student data in the public GitHub repository. No service-role key in the client.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists imagination;
revoke all on schema imagination from public, anon, authenticated;
create table imagination.rooms (
 code text primary key check (code ~ '^[0-9]{6}$'), title text not null, key_crypt text not null, owner uuid,
 gallery text unique not null, created_at timestamptz not null default now()
);
create table imagination.works (
 room text not null references imagination.rooms(code) on delete cascade,
 id text not null, token_hash bytea not null, work jsonb not null,
 feedback text not null default '', published boolean not null default false,
 share text unique not null, updated_at timestamptz not null default now(),
 primary key(room,id)
);
alter table imagination.rooms enable row level security;
alter table imagination.works enable row level security;
revoke all on all tables in schema imagination from public,anon,authenticated;

-- The provisioned teacher creates rooms with an authenticated Supabase account.
create function public.ip_create_room(p_title text,p_password text) returns jsonb language plpgsql security definer set search_path='' as $$
declare c text; g text:=replace(gen_random_uuid()::text,'-',''); n int:=0;
begin
 if auth.uid() is null then raise exception '교사 로그인이 필요합니다.'; end if;
 if length(p_title)>30 or length(trim(p_title))=0 then raise exception '학급 이름을 확인해 주세요.'; end if;
 if p_password is null or length(p_password)<6 or length(p_password)>30 then raise exception '학급 비밀번호는 6~30자로 정해 주세요.'; end if;
 loop
  c:=lpad((abs(hashtextextended(gen_random_uuid()::text,0))%1000000)::text,6,'0');
  exit when not exists(select 1 from imagination.rooms where code=c);
  n:=n+1; if n>50 then raise exception '반 코드를 만들지 못했어요. 다시 눌러 주세요.'; end if;
 end loop;
 insert into imagination.rooms(code,title,key_crypt,gallery,owner) values(c,p_title,extensions.crypt(p_password,extensions.gen_salt('bf',8)),g,auth.uid());
 return jsonb_build_object('code',c,'gallery',g);
end $$;

create function public.ip_submit(p_code text,p_token text,p_work jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare old imagination.works; clean jsonb; rid text;
begin
 if length(p_token)<32 or length(p_token)>200 then raise exception '제출 열쇠를 확인해 주세요.'; end if;
 if p_work is null or octet_length(p_work::text)>2800000 then raise exception '작품 파일이 너무 큽니다.'; end if;
 if coalesce(p_work->>'version','')<>'1' or coalesce(p_work->>'topic','') not in ('shapes','toys','observe','animal')
 or coalesce(p_work->>'id','')!~'^[a-zA-Z0-9-]{1,100}$'
 or coalesce(p_work#>>'{student,number}','')!~'^[0-9]{1,2}$'
 or length(coalesce(p_work#>>'{student,nickname}','')) not between 1 and 12
 or length(coalesce(p_work->>'title','')) not between 1 and 80
 or coalesce(p_work->>'preview','')!~'^data:image/png;base64,[A-Za-z0-9+/=]+$'
 or length(p_work->>'preview')>800000
 or jsonb_typeof(p_work->'data') is distinct from 'object' then raise exception '올바른 작품 파일이 아닙니다.'; end if;
 -- Lock the room so limits and updates cannot race.
 perform 1 from imagination.rooms where code=p_code for update;
 if not found then raise exception '반 코드를 확인해 주세요.'; end if;
 rid:=p_work->>'id';select * into old from imagination.works where room=p_code and id=rid;
 if found and old.token_hash<>sha256(convert_to(p_token,'UTF8')) then raise exception '이 작품을 수정할 권한이 없습니다.'; end if;
 if old.id is null and (select count(*) from imagination.works where room=p_code)>=400 then raise exception '학급 작품함이 가득 찼습니다.'; end if;
 clean:=jsonb_build_object('version',1,'id',rid,'topic',p_work->>'topic','student',jsonb_build_object('number',p_work#>>'{student,number}','nickname',p_work#>>'{student,nickname}'),'title',p_work->>'title','data',p_work->'data','preview',p_work->>'preview','updated',now());
 insert into imagination.works(room,id,token_hash,work,share) values(p_code,rid,sha256(convert_to(p_token,'UTF8')),clean,replace(gen_random_uuid()::text,'-',''))
 on conflict(room,id) do update set work=excluded.work,published=false,feedback='',updated_at=now();
 return jsonb_build_object('submitted',true);
end $$;

create function public.ip_teacher_read(p_code text,p_key text) returns jsonb language plpgsql security definer set search_path='' as $$
declare r imagination.rooms; result jsonb;
begin
 select * into r from imagination.rooms where code=p_code and key_crypt=extensions.crypt(p_key,key_crypt);
 if not found then raise exception '반 코드 또는 학급 비밀번호를 확인해 주세요.'; end if;
 select coalesce(jsonb_agg(work||jsonb_build_object('feedback',feedback,'published',published,'share',share) order by updated_at desc),'[]'::jsonb) into result from imagination.works where room=p_code;
 return jsonb_build_object('code',r.code,'gallery',r.gallery,'title',r.title,'works',result);
end $$;

create function public.ip_review(p_code text,p_key text,p_id text,p_feedback text,p_publish boolean) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from imagination.rooms where code=p_code and key_crypt=extensions.crypt(p_key,key_crypt)) then raise exception '학급 비밀번호를 확인해 주세요.'; end if;
 if length(p_feedback)>120 then raise exception '피드백은 120자 이내로 적어 주세요.'; end if;
 update imagination.works set feedback=p_feedback,published=p_publish where room=p_code and id=p_id;
 if not found then raise exception '작품이 없습니다.'; end if;
 return jsonb_build_object('saved',true);
end $$;

create function public.ip_delete_work(p_code text,p_key text,p_id text) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from imagination.rooms where code=p_code and key_crypt=extensions.crypt(p_key,key_crypt)) then raise exception '학급 비밀번호를 확인해 주세요.'; end if;
 delete from imagination.works where room=p_code and id=p_id;
 return jsonb_build_object('deleted',true);
end $$;

create function public.ip_exhibit(p_token text,p_single boolean) returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(w.work order by w.updated_at desc),'[]'::jsonb)
 from imagination.works w join imagination.rooms r on r.code=w.room
 where w.published and ((p_single and w.share=p_token) or (not p_single and r.gallery=p_token));
$$;
revoke all on function public.ip_create_room(text,text) from public,anon;
grant execute on function public.ip_create_room(text,text) to authenticated;
revoke all on function public.ip_submit(text,text,jsonb),public.ip_teacher_read(text,text),public.ip_review(text,text,text,text,boolean),public.ip_delete_work(text,text,text),public.ip_exhibit(text,boolean) from public;
grant execute on function public.ip_submit(text,text,jsonb),public.ip_teacher_read(text,text),public.ip_review(text,text,text,text,boolean),public.ip_delete_work(text,text,text),public.ip_exhibit(text,boolean) to anon,authenticated;

-- 우리 반 탭: 반 코드를 아는 학생은 선생님이 전시한 작품만 볼 수 있어요.
create or replace function public.ip_room_exhibit(p_code text) returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(w.work order by w.updated_at desc),'[]'::jsonb)
 from imagination.works w where w.room=p_code and w.published;
$$;

-- 학생: 내가 보낸 작품의 전시 여부와 선생님 한마디를 확인해요(제출 열쇠가 맞는 작품만).
create or replace function public.ip_my_status(p_code text,p_items jsonb) returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',w.id,'title',w.work->>'title','topic',w.work->>'topic','feedback',w.feedback,'published',w.published,'updated',w.updated_at) order by w.updated_at desc),'[]'::jsonb)
 from imagination.works w
 join jsonb_array_elements(case when jsonb_typeof(p_items)='array' and jsonb_array_length(p_items)<=100 then p_items else '[]'::jsonb end) i
   on w.room=p_code and w.id=i->>'id' and w.token_hash=sha256(convert_to(coalesce(i->>'token',''),'UTF8'));
$$;
revoke all on function public.ip_room_exhibit(text),public.ip_my_status(text,jsonb) from public;
grant execute on function public.ip_room_exhibit(text),public.ip_my_status(text,jsonb) to anon,authenticated;

-- 선생님: 내가 만든 학급 목록(반 코드와 이름만)
create or replace function public.ip_my_rooms() returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('code',code,'title',title,'created',created_at) order by created_at desc),'[]'::jsonb)
 from imagination.rooms where owner=auth.uid() and auth.uid() is not null;
$$;
revoke all on function public.ip_my_rooms() from public,anon;
grant execute on function public.ip_my_rooms() to authenticated;

-- 선생님 학급 관리: 로그인한 선생님은 자기 학급을 비밀번호 없이 관리
create or replace function public.ip_my_rooms() returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('code',r.code,'title',r.title,'created',r.created_at,'gallery',r.gallery,
  'works',(select count(*) from imagination.works w where w.room=r.code),
  'shown',(select count(*) from imagination.works w where w.room=r.code and w.published),
  'students',(select count(distinct w.work#>>'{student,number}') from imagination.works w where w.room=r.code)) order by r.created_at desc),'[]'::jsonb)
 from imagination.rooms r where auth.uid() is not null and r.owner=auth.uid();
$$;
create or replace function public.ip_teacher_read(p_code text,p_key text) returns jsonb language plpgsql security definer set search_path='' as $$
declare r imagination.rooms; result jsonb;
begin
 select * into r from imagination.rooms where code=p_code and (key_crypt=extensions.crypt(coalesce(p_key,''),key_crypt) or (owner is not null and owner=auth.uid()));
 if not found then raise exception '반 코드 또는 학급 비밀번호를 확인해 주세요.'; end if;
 select coalesce(jsonb_agg(work||jsonb_build_object('feedback',feedback,'published',published,'share',share) order by updated_at desc),'[]'::jsonb) into result from imagination.works where room=p_code;
 return jsonb_build_object('code',r.code,'gallery',r.gallery,'title',r.title,'works',result);
end $$;
create or replace function public.ip_review(p_code text,p_key text,p_id text,p_feedback text,p_publish boolean) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from imagination.rooms where code=p_code and (key_crypt=extensions.crypt(coalesce(p_key,''),key_crypt) or (owner is not null and owner=auth.uid()))) then raise exception '학급 비밀번호를 확인해 주세요.'; end if;
 if length(p_feedback)>120 then raise exception '피드백은 120자 이내로 적어 주세요.'; end if;
 update imagination.works set feedback=p_feedback,published=p_publish where room=p_code and id=p_id;
 if not found then raise exception '작품이 없습니다.'; end if;
 return jsonb_build_object('saved',true);
end $$;
create or replace function public.ip_delete_work(p_code text,p_key text,p_id text) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from imagination.rooms where code=p_code and (key_crypt=extensions.crypt(coalesce(p_key,''),key_crypt) or (owner is not null and owner=auth.uid()))) then raise exception '학급 비밀번호를 확인해 주세요.'; end if;
 delete from imagination.works where room=p_code and id=p_id;
 return jsonb_build_object('deleted',true);
end $$;
create or replace function public.ip_room_update(p_code text,p_title text,p_password text) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from imagination.rooms where code=p_code and owner=auth.uid()) then raise exception '내가 만든 학급만 바꿀 수 있어요.'; end if;
 if p_title is not null then if length(trim(p_title))=0 or length(p_title)>30 then raise exception '학급 이름을 확인해 주세요.'; end if; update imagination.rooms set title=trim(p_title) where code=p_code; end if;
 if p_password is not null then if length(p_password)<6 or length(p_password)>30 then raise exception '학급 비밀번호는 6~30자로 정해 주세요.'; end if; update imagination.rooms set key_crypt=extensions.crypt(p_password,extensions.gen_salt('bf',8)) where code=p_code; end if;
 return jsonb_build_object('saved',true);
end $$;
create or replace function public.ip_room_delete(p_code text) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception '선생님 로그인이 필요해요.'; end if;
 delete from imagination.rooms where code=p_code and owner=auth.uid();
 if not found then raise exception '내가 만든 학급만 지울 수 있어요.'; end if;
 return jsonb_build_object('deleted',true);
end $$;
create or replace function public.ip_room_claim(p_code text,p_key text) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception '선생님 로그인이 필요해요.'; end if;
 update imagination.rooms set owner=auth.uid() where code=p_code and owner is null and key_crypt=extensions.crypt(coalesce(p_key,''),key_crypt);
 if not found then raise exception '반 코드와 비밀번호를 확인해 주세요. 다른 선생님의 학급은 가져올 수 없어요.'; end if;
 return jsonb_build_object('claimed',true);
end $$;
revoke all on function public.ip_room_update(text,text,text),public.ip_room_delete(text),public.ip_room_claim(text,text) from public,anon;
grant execute on function public.ip_room_update(text,text,text),public.ip_room_delete(text),public.ip_room_claim(text,text) to authenticated;

-- 상상 놀이터 2 주제(비눗방울·초능력·숨바꼭질·바꾸기)도 제출할 수 있게
create or replace function public.ip_submit(p_code text,p_token text,p_work jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare old imagination.works; clean jsonb; rid text;
begin
 if length(p_token)<32 or length(p_token)>200 then raise exception '제출 열쇠를 확인해 주세요.'; end if;
 if p_work is null or octet_length(p_work::text)>2800000 then raise exception '작품 파일이 너무 큽니다.'; end if;
 if coalesce(p_work->>'version','')<>'1' or coalesce(p_work->>'topic','') not in ('shapes','toys','observe','animal','bubble','hero','hide','change')
 or coalesce(p_work->>'id','')!~'^[a-zA-Z0-9-]{1,100}$'
 or coalesce(p_work#>>'{student,number}','')!~'^[0-9]{1,2}$'
 or length(coalesce(p_work#>>'{student,nickname}','')) not between 1 and 12
 or length(coalesce(p_work->>'title','')) not between 1 and 80
 or coalesce(p_work->>'preview','')!~'^data:image/png;base64,[A-Za-z0-9+/=]+$'
 or length(p_work->>'preview')>800000
 or jsonb_typeof(p_work->'data') is distinct from 'object' then raise exception '올바른 작품 파일이 아닙니다.'; end if;
 -- Lock the room so limits and updates cannot race.
 perform 1 from imagination.rooms where code=p_code for update;
 if not found then raise exception '반 코드를 확인해 주세요.'; end if;
 rid:=p_work->>'id';select * into old from imagination.works where room=p_code and id=rid;
 if found and old.token_hash<>sha256(convert_to(p_token,'UTF8')) then raise exception '이 작품을 수정할 권한이 없습니다.'; end if;
 if old.id is null and (select count(*) from imagination.works where room=p_code)>=400 then raise exception '학급 작품함이 가득 찼습니다.'; end if;
 clean:=jsonb_build_object('version',1,'id',rid,'topic',p_work->>'topic','student',jsonb_build_object('number',p_work#>>'{student,number}','nickname',p_work#>>'{student,nickname}'),'title',p_work->>'title','data',p_work->'data','preview',p_work->>'preview','updated',now());
 insert into imagination.works(room,id,token_hash,work,share) values(p_code,rid,sha256(convert_to(p_token,'UTF8')),clean,replace(gen_random_uuid()::text,'-',''))
 on conflict(room,id) do update set work=excluded.work,published=false,feedback='',updated_at=now();
 return jsonb_build_object('submitted',true);
end $$;
