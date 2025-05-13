"use client";

export default function FontGuide() {
  return (
    <>
      <div className="flex-1">
        <table className="table-guide">
          <thead>
            <tr>
              <th>Tag / class</th>
              <th> Font Size / Spacing / Line Height</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="extag">.font-chap</span>
              </td>
              <td>
                <span className="font-chap">ChapRegular</span>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f26</p>
              </td>
              <td>
                <p className="f26">26 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f24</p>
              </td>
              <td>
                <p className="f24">24 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f22</p>
              </td>
              <td>
                <p className="f22">20 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f20</p>
              </td>
              <td>
                <p className="f20">18 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f18</p>
              </td>
              <td>
                <p className="f18">16 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">&#x3C;h1&#x3E;&#x3C;/h1&#x3E; / .h1</p>
              </td>
              <td>
                <h1> 80 / 0% / 150%</h1>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">&#x3C;h2&#x3E;&#x3C;/h2&#x3E; / .h2</p>
                <p className="extag mt-11">.font-chap .tracking-chap64</p>
              </td>
              <td>
                <h2>64 / 0% / 150%</h2>
                <h2 className="font-chap tracking-chap64">64 / 0% / 150%</h2>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">&#x3C;h3&#x3E;&#x3C;/h3&#x3E; / .h3</p>
              </td>
              <td>
                <h3>h3 44 / 0% / 150%</h3>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f32</p>
              </td>
              <td>
                <p className="f32">44 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f30</p>
              </td>
              <td>
                <p className="f30">36 / 0% / 150%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="extag">.f28</p>
              </td>
              <td>
                <p className="f28">32 / 0% / 150%</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
