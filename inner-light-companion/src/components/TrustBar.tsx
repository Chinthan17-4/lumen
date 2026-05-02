export const TrustBar = () => {
  const items = [
    { stat: "98%", label: "feel heard" },
    { stat: "24/7", label: "available" },
    { stat: "100%", label: "private" },
    { stat: "0", label: "cost" },
  ];
  return (
    <div className="glass-card rounded-2xl px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
      {items.map((i) => (
        <div key={i.label} className="flex flex-col">
          <span className="text-xl font-bold text-gradient">{i.stat}</span>
          <span className="text-xs text-muted-foreground">{i.label}</span>
        </div>
      ))}
    </div>
  );
};
