import Image from "next/image";

export default function Pagination({
  current = 1,
  totalPages = 1,
  onChange = () => {},
  maxVisible = 5,
}) {
  const goToPage = (page) => {
    const validPage = Math.min(Math.max(page, 1), totalPages);
    if (validPage !== current) onChange(validPage);
  };

  const startPage = Math.max(1, current - Math.floor(maxVisible / 2));
  const endPage = Math.min(totalPages, startPage + maxVisible - 1);

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="mt-[40px] flex items-center justify-center gap-1 text-sm">
      <button
        onClick={() => goToPage(1)}
        disabled={current === 1}
        className="px-1 lg:px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
      >
        <Image
          src={"/images/icon/ic_double_arrow_left.svg"}
          alt={"first"}
          width={24}
          height={24}
          className="w-[20px] lg:w-[24px]"
        />
      </button>

      <button
        onClick={() => goToPage(current - 1)}
        disabled={current === 1}
        className="px-1 lg:px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
      >
        <Image
          src={"/images/icon/ic_arrow_left.svg"}
          alt={"first"}
          width={24}
          height={24}
          className="w-[20px] lg:w-[24px]"
        />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => goToPage(page)}
          className={`px-[9px] py-[2px] lg:px-[13px] lg:py-[6px] text-[12px] lg:text-[16px] ${
            page === current
              ? "bg-[#3C3A34] font-bold text-white "
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => goToPage(current + 1)}
        disabled={current === totalPages}
        className="px-1 lg:px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
      >
        <Image
          src={"/images/icon/ic_arrow_right.svg"}
          alt={"right"}
          width={24}
          height={24}
          className="w-[20px] lg:w-[24px]"
        />
      </button>

      <button
        onClick={() => goToPage(totalPages)}
        disabled={current === totalPages}
        className="px-1 lg:px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
      >
        <Image
          src={"/images/icon/ic_double_arrow_right.svg"}
          alt={"last"}
          width={24}
          height={24}
          className="w-[20px] lg:w-[24px]"
        />
      </button>
    </div>
  );
}
