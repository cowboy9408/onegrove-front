"use client";

export default function ExamplesButton() {
  return (
    <>
      <div className="flex-1">
        <p>추후 케이스 업데이트 있습니다.</p>
        <table className="table-guide mt-5">
          <colgroup>
            <col className="w-80" />
            <col />
          </colgroup>
          <thead>
            <tr className="">
              <th>Tag / class</th>
              <th>button</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p className="extag mb-2">.button-basic</p>
                1. bgColor 따로 넣어주세요
                <br />
                2. group 사용시
                <p className="extag">
                  &#39;.group &gt; .button-basic.colorName&#39;
                </p>
              </td>
              <td>
                <div className="">
                  <p className="extag mb-2">.button-basic.bg-themeBlack</p>
                  <div className="button-basic bg-themeBlack ">
                    <div className="txt">Read more</div>
                  </div>
                  <p className="extag mt-2 mb-2">.button-basic.bg-themeWhite</p>
                  <div className="button-basic bg-themeWhite">
                    <div className="txt">Read more</div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
