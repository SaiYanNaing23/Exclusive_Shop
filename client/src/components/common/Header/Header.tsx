import NavigationTabs from "../NavigationTabs/NavigationTabs";
import UserActionBar from "../UserActionBar/UserActionBar";

export default function Header() {
  return (
    <>
      <nav className="border-b-2 pt-6 pb-3">
        <header className="min-w-[320px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-x-28">
          <h1 className="font-bold text-[24px] tracking-widest leading-6">
            Exclusive
          </h1>
          <NavigationTabs />
          <UserActionBar />
        </header>
      </nav>
    </>
  );
}
