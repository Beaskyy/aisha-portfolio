import Image from "next/image";

export function EmailMockup() {
  return (
    <div className="mockup work-image" aria-label="Email management workflow demonstration">
      <Image
        src="/email.png"
        alt="Email management inbox workflow demonstration"
        fill
        sizes="(max-width: 820px) 92vw, 55vw"
      />
    </div>
  );
}

export function CalendarMockup() {
  return (
    <div className="mockup work-image" aria-label="Calendar management workflow demonstration">
      <Image
        src="/calendar.png"
        alt="Weekly calendar scheduling workflow demonstration"
        fill
        sizes="(max-width: 820px) 92vw, 55vw"
      />
    </div>
  );
}

export function ExcelMockup() {
  return (
    <div className="mockup work-image" aria-label="Spreadsheet administration workflow demonstration">
      <Image
        src="/excel.png"
        alt="Microsoft Excel administrative tracking workflow demonstration"
        fill
        sizes="(max-width: 820px) 92vw, 55vw"
      />
    </div>
  );
}

export function TrelloMockup() {
  return (
    <div className="mockup work-image" aria-label="Trello project coordination workflow demonstration">
      <Image
        src="/trello.png"
        alt="Trello Kanban project coordination workflow demonstration"
        fill
        sizes="(max-width: 820px) 92vw, 55vw"
      />
    </div>
  );
}
