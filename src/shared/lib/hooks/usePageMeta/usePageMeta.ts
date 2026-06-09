import { useEffect } from "react";

interface UsePageMetaProps {
  title: string;
  description: string;
}

export const usePageMeta = ({ title, description }: UsePageMetaProps) => {
  useEffect(() => {
    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');

    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }
  }, [title, description]);
};
