export function SuitesMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <img
      className="suites-mark"
      src={inverted ? "/brand/kanso-suites-logo-paper.svg" : "/brand/kanso-suites-logo.svg"}
      width={884}
      height={120}
      alt="Kanso Suites"
      lang="en"
      loading={inverted ? "lazy" : "eager"}
    />
  );
}
