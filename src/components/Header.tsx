function Header() {
  return (
    <header className="h-[5.5vh] bg-amber-100">
      <div className="max-w-5xl mx-auto px-12 h-full flex justify-between items-center">
        <span>MOVIE PICK</span>
        <nav>
          <ul className="flex justify-center gap-5">
            <li>소개</li>
            <li>출연진</li>
            <li>리뷰</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
