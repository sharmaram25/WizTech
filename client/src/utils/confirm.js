import { create } from 'zustand';

export const useQuestion = create(() => ({ question: null }));

// Asks before something that cannot be undone. Resolves to true or false.
//   confirm({ title, text, action })
export const confirm = (question) =>
  new Promise((resolve) => {
    const answer = (yes) => {
      useQuestion.setState({ question: null });
      resolve(yes);
    };
    useQuestion.setState({ question: { ...question, answer } });
  });
