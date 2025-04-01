export default function ExamplesButton() {
  return (
    <>
      <div className="flex w-full">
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
                  bgColor 따로 넣어주세요
                </td>
                <td>
                  <div className="">
                    <p className="extag mb-2">.button-basic.bg-themeBlack</p>
                    <button className="button-basic bg-themeBlack">
                      <span className="txt text-white">Read more</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
