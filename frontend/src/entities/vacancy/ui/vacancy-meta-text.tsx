interface MetaTextProps {
  label: string;
  value: string;
}

export const MetaText = ({ label, value }: MetaTextProps) => (
  <>
    <p className={"text-zinc-400 text-[0.8rem] sm:text-body"}>{label}</p>
    <p className={"text-[0.8rem] sm:text-body"}>{value}</p>
  </>
);
