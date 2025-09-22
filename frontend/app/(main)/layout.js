import MainHeader from "../components/ui/home/MainHeader";
import { FilterProvider } from "../components/ui/home/FilterProvider";

export default function MainLayout({ children }) {
  return (
    <>
      <FilterProvider>
        <MainHeader />
        {children}
      </FilterProvider>
    </>
  );
}
