import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "부동산 계산소의 개인정보처리방침입니다. 계산기 입력값, 쿠키, 광고에 관한 처리 기준을 안내합니다.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="shell max-w-3xl py-12">
      <nav className="text-[12px] text-[#8a94ab]" aria-label="이동 경로">
        <Link href="/" className="hover:text-[#0b1b3f]">
          홈
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#43506d]">개인정보처리방침</span>
      </nav>
      <h1 className="mt-4 text-[28px] font-extrabold tracking-[-0.04em] text-[#0b1b3f]">개인정보처리방침</h1>
      <p className="mt-2 text-[13px] text-[#8a94ab]">시행일: 2026년 12월 10일</p>

      <div className="guide mt-8">
        <p>
          부동산 계산소(이하 “사이트”)는 이용자의 개인정보를 소중히 생각하며, 「개인정보 보호법」 등 관련 법령을 준수합니다.
          본 방침은 사이트가 어떤 정보를 처리하고 어떻게 보호하는지 안내합니다.
        </p>

        <h2>1. 계산기 입력값</h2>
        <p>
          임대수익률·대출이자·청약 가점 계산기에 입력한 금액, 날짜, 가족 수 등의 값은{" "}
          <strong>서버로 전송되지 않으며 모두 이용자의 브라우저 안에서만 계산</strong>됩니다. 사이트는 해당 값을 수집하거나
          보관하지 않습니다.
        </p>
        <p>
          다만 편의를 위해 마지막 입력값을 이용자의 브라우저 저장소(localStorage)에 저장할 수 있습니다. 이 값은 이용자의
          기기에만 남고 사이트 운영자가 열람할 수 없으며, 브라우저의 사이트 데이터 삭제 기능으로 언제든 지울 수 있습니다.
        </p>

        <h2>2. 자동으로 수집되는 정보</h2>
        <p>
          사이트는 별도의 회원가입을 받지 않습니다. 다만 호스팅 사업자(Vercel)의 서비스 운영 과정에서 접속 기록(IP 주소,
          접속 일시, 브라우저·기기 정보, 요청한 페이지)이 생성·보관될 수 있으며, 이는 서비스 안정성과 보안을 위한
          최소한의 정보입니다.
        </p>

        <h2>3. 쿠키 및 광고</h2>
        <p>
          사이트는 향후 Google AdSense 등 제3자 광고 서비스를 게재할 수 있습니다. 이 경우 Google 및 광고 파트너는 쿠키를
          사용해 이용자의 이전 방문 기록을 기반으로 광고를 표시할 수 있습니다.
        </p>
        <ul>
          <li>
            Google의 광고 쿠키 사용에 대한 자세한 내용은{" "}
            <a href="https://policies.google.com/technologies/ads?hl=ko" target="_blank" rel="noopener noreferrer">
              Google 광고 정책
            </a>
            에서 확인할 수 있습니다.
          </li>
          <li>
            맞춤 광고를 원하지 않는 경우{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
              Google 광고 설정
            </a>
            에서 비활성화할 수 있습니다.
          </li>
          <li>브라우저 설정에서 쿠키 저장을 거부할 수 있으며, 이 경우 일부 기능 이용에 제한이 있을 수 있습니다.</li>
        </ul>
        <p>
          사이트는 광고 서비스의 게재 여부와 무관하게 이용자가 계산기에 입력한 값을 광고 사업자에게 제공하지 않습니다.
        </p>

        <h2>4. 개인정보의 보유 및 파기</h2>
        <p>
          사이트는 회원 정보를 수집하지 않으므로 별도의 개인정보 보유 기간이 없습니다. 호스팅 사업자가 생성하는 접속 기록은
          해당 사업자의 정책에 따라 보관·파기됩니다. 브라우저 저장소에 남은 입력값은 이용자가 직접 삭제할 수 있습니다.
        </p>

        <h2>5. 이용자의 권리</h2>
        <p>
          이용자는 언제든지 브라우저 저장소를 삭제하거나 쿠키 저장을 거부할 수 있습니다. 개인정보 처리에 관한 문의는 아래
          연락처로 보내 주시면 성실히 답변하겠습니다.
        </p>

        <h2>6. 개인정보 보호 책임자</h2>
        <ul>
          <li>운영자: 부동산 계산소</li>
          <li>이메일: lwy090705@gmail.com</li>
        </ul>

        <h2>7. 방침의 변경</h2>
        <p>
          본 방침은 법령이나 서비스 변경에 따라 수정될 수 있습니다. 변경 시 사이트 내 공지를 통해 안내하며, 중요한 변경이
          있는 경우 시행일을 명시합니다.
        </p>

        <div className="note mt-8">
          본 사이트는 부동산·금융 계산 결과를 참고용으로 제공하며, 개별 계약이나 투자에 대한 법적·재무적 조언을 제공하지
          않습니다.
        </div>
      </div>
    </div>
  );
}
