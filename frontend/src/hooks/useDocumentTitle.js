import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | Predictive Financial Fraud Analytics` : 'Predictive Financial Fraud Analytics using Machine Learning';
    return () => {
      document.title = previous;
    };
  }, [title]);
}
