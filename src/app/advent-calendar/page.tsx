import CalendarDecorations from "./components/calendar-decorations";
import AdventCalendarHeader from "./components/calendar-header";
import CalendarItems from "./components/calendar-items";

const AdventCalendarPage = () => {
  return (
    <>
      <CalendarDecorations />
      <div className="main-padding relative flex w-full flex-col items-center">
        <AdventCalendarHeader />
        <CalendarItems items={[]} />
      </div>
    </>
  );
};

export default AdventCalendarPage;
