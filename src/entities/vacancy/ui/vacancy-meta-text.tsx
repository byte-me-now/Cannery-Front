interface MetaTextProps {
  label: string;
  value: string;
}

export const MetaText = ({ label, value }: MetaTextProps) => (
  <>
    <p className={"text-zinc-400"}>{label}</p>
    <p>{value}</p>
  </>
);
