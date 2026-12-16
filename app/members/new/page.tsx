import MemberForm from "@/components/MemberForm";
import { createMember } from "@/app/members/actions";

export default function NewMemberPage() {
  return (
    <>
      <h1>회원가입</h1>
      <MemberForm action={createMember} />
    </>
  );
}
