import DataTable from "@/components/ui/datatable";
const Referrals = () => {
  // const { affiliate } = useAffiliatesContext();

  const exampleData = [
    {
      username: "user1",
      deposited: 100,
      wagered: 100,
      commission: 10,
    },
    {
      username: "user2",
      deposited: 100,
      wagered: 100,
      commission: 10,
    },
    {
      username: "user3",
      deposited: 100,
      wagered: 50,
      commission: 5,
    },
  ];

  return (
    <div className="flex h-auto w-full gap-4 border-gray-b bg-dark-main">
      <DataTable
        titles={["Username", "Deposited", "Wagered", "Commission"]}
        data={exampleData}
      />
    </div>
  );
};

export { Referrals };
