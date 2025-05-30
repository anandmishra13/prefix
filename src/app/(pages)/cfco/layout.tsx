export default function CfcoLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;  // make modal optional
}) {
  return (
    <>
      <main>{children}</main>
      {modal && <aside>{modal}</aside>}
    </>
  );
}
