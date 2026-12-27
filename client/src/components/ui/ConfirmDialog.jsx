import { useQuestion } from '../../utils/confirm';
import Button from './Button';
import Dialog from './Dialog';

const ConfirmDialog = () => {
  const question = useQuestion((state) => state.question);

  return (
    <Dialog isOpen={Boolean(question)} onClose={() => question.answer(false)} title={question?.title} role="alertdialog">
      <p className="text-lg text-mute">{question?.text}</p>
      <div className="mt-6 grid grid-cols-2 gap-2">
        <Button variant="quiet" data-autofocus onClick={() => question.answer(false)}>Keep it</Button>
        <Button variant="danger" onClick={() => question.answer(true)}>{question?.action}</Button>
      </div>
    </Dialog>
  );
};

export default ConfirmDialog;
