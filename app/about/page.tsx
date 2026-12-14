import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "서비스 소개 및 문의",
  description:
    "부동산 계산소는 임대수익률·대출이자·DSR·청약 가점을 한곳에서 계산하는 무료 도구입니다. 운영 원칙과 문의 방법을 안내합니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="shell max-w-3xl py-12">
      <nav className="text-[12px] text-[#8a94ab]" aria-label="이동 경로">
        <Link href="/" className="hover:text-[#0b1b3f]">
          홈
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#43506d]">서비스 소개</span>
      </nav>

      <h1 className="mt-4 text-[28px] font-extrabold tracking-[-0.04em] text-[#0b1b3f]">부동산 계산소 소개</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#5b6784]">
        계약 전에 꼭 확인해야 할 숫자를, 광고 없이 빠르게 계산할 수 있도록 만든 무료 도구입니다.
      </p>

      <div className="guide mt-8">
        <h2>왜 만들었나</h2>
        <p>
          부동산 중개 자료의 수익률은 대개 대출이자와 공실, 취득세를 빼지 않은 표면 수익률입니다. 대출 상환방식은 설명 없이
          “월 150만원”처럼 한 숫자만 제시되기 일쑤고, 청약 가점은 배점표가 여러 문서에 흩어져 있습니다. 현장에서 상담을 해
          보면, 결국 사람들이 알고 싶은 것은 “내가 실제로 얼마를 내고 얼마를 버는가”입니다.
        </p>
        <p>
          부동산 계산소는 그 질문에 바로 답하기 위해 시작했습니다. 매매가와 임대 조건을 넣으면 취득세·공실·대출이자를 반영한
          순수익률과 자기자본수익률을, 대출금과 금리를 넣으면 세 가지 상환방식의 총이자와 DSR을, 생년월일 대신 무주택 시작
          시점과 통장 가입일을 넣으면 84점 만점 청약 가점을 한 화면에서 보여 줍니다.
        </p>

        <h2>이 사이트가 지키는 원칙</h2>
        <ul>
          <li>
            <strong>입력값은 서버로 보내지 않습니다.</strong> 모든 계산은 브라우저에서 이루어지고, 마지막 입력값은 편의를 위해
            사용 중인 기기에만 저장됩니다.
          </li>
          <li>
            <strong>회원가입·로그인을 받지 않습니다.</strong> 이름, 전화번호, 주민등록번호를 요구하지 않습니다.
          </li>
          <li>
            <strong>계산 공식을 공개합니다.</strong> 가이드에서 각 계산기의 공식과 가정을 확인할 수 있습니다.
          </li>
          <li>
            <strong>과장하지 않습니다.</strong> 계산 결과는 참고 자료이며, 실제 세율·금리·청약 기준은 공식 기관의 안내를
            확인하도록 안내합니다.
          </li>
        </ul>

        <h2>제공하는 계산기</h2>
        <div className="my-4 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
          <table className="data-table">
            <thead>
              <tr>
                <th>계산기</th>
                <th>주요 결과</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">임대수익률</td>
                <td>취득세·공실 반영 순수익률, 자기자본수익률(ROE), 월 현금흐름, 회수 기간</td>
              </tr>
              <tr>
                <td className="font-semibold">대출이자·DSR</td>
                <td>원리금균등·원금균등·만기일시의 월 상환액·총이자 비교, DSR·스트레스 DSR</td>
              </tr>
              <tr>
                <td className="font-semibold">청약 가점</td>
                <td>무주택 32점·부양가족 35점·통장 17점 자동 계산, 총점 84점</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>운영과 문의</h2>
        <p>
          부동산 분양·상담과 투자수익률 분석 업무를 해 온 운영자가 직접 기획·제작·운영합니다. 기능 제안, 오류 제보, 제휴
          문의는 아래 이메일로 보내 주세요. 확인 후 순차적으로 답변드립니다.
        </p>
        <ul>
          <li>
            이메일: <a href="mailto:lwy090705@gmail.com">lwy090705@gmail.com</a>
          </li>
          <li>운영: 부동산 계산소 (개인 운영)</li>
        </ul>

        <div className="note mt-8">
          계산 결과에 오류가 의심되는 경우, 입력값과 함께 이메일로 알려 주시면 확인 후 수정하겠습니다. 다만 개별 물건이나
          대출 조건에 대한 자문은 제공하지 않습니다.
        </div>

        <div className="mt-8">
          <Link href="/#calculator" className="btn btn-primary">
            계산기로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
