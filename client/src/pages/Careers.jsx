import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';
import Button from '../components/ui/Button';
import Dialog from '../components/ui/Dialog';
import Field from '../components/ui/Field';
import Notice, { LoadError } from '../components/ui/Notice';
import { Skeletons } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { apply, listJobs } from '../services/content';
import useAuthStore from '../store/authStore';
import { mobileNumber } from '../utils/india';

const ApplicationForm = ({ job, onSent }) => {
  const user = useAuthStore((state) => state.user);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    try {
      await apply(job.id, form);
      toast.success('Your application is in. Thank you!');
      onSent();
    } catch (error) {
      toast.error(error.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Full name" name="name" autoComplete="name" required maxLength={100} defaultValue={user?.name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={user?.email} />
        <Field label="Mobile (optional)" name="phone" {...mobileNumber} />
      </div>
      <Field label="Why this job, and why you?" as="textarea" name="letter" rows={6} required maxLength={5000} />
      <Field label="Link to your CV (optional)" name="resumeUrl" type="url" placeholder="https://" pattern="https://.*" title="Start with https://" maxLength={500} />
      <Button type="submit" size="lg" disabled={saving} className="w-full">{saving ? 'Sending...' : 'Send application'}</Button>
    </form>
  );
};

const Careers = () => {
  const { data: jobs, error, reload } = useLoad('jobs', listJobs);
  const [applyingTo, setApplyingTo] = useState(null);

  useTitle('Careers');

  return (
    <div className="shell pt-4">
      <h1 className="display text-[clamp(3rem,11vw,10rem)]">Work with us</h1>
      <p className="mb-10 mt-6 max-w-[34rem] text-lg text-mute">A small team in Bengaluru that tests, repairs, photographs and argues about good things for a living.</p>

      {error ? (
        <LoadError what="Jobs" onRetry={reload} />
      ) : !jobs ? (
        <div className="space-y-2"><Skeletons count={4} className="h-24" /></div>
      ) : jobs.length === 0 ? (
        <Notice title="No openings right now">Check back soon. This page is always up to date.</Notice>
      ) : (
        <ul>
          {jobs.map((job) => (
            <li key={job.id} className="border-t-[3px] border-ink last:border-b-[3px]">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden sm:py-8">
                  <span>
                    <span className="title block text-[clamp(1.75rem,4.5vw,3.75rem)] transition-[font-stretch] duration-300 ease-spring group-hover:[font-stretch:125%]">{job.title}</span>
                    <span className="mt-2 block text-mute">{job.type}, {job.location}</span>
                  </span>
                  <Plus className="h-8 w-8 flex-shrink-0 transition-transform duration-300 ease-spring group-open:rotate-45" aria-hidden="true" />
                </summary>
                <div className="grid animate-rise gap-x-16 gap-y-6 pb-10 lg:grid-cols-2">
                  <div>
                    <p className="text-xl leading-relaxed">{job.description}</p>
                    <Button size="lg" variant="accent" onClick={() => setApplyingTo(job)} className="mt-8">Apply for this job</Button>
                  </div>
                  <div>
                    <h3 className="mb-3 font-semibold">What we are looking for</h3>
                    <ul className="list-disc space-y-2 pl-5 text-lg">
                      {job.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
                    </ul>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}

      <Dialog isOpen={Boolean(applyingTo)} onClose={() => setApplyingTo(null)} title={applyingTo?.title ?? ''}>
        <ApplicationForm job={applyingTo} onSent={() => setApplyingTo(null)} />
      </Dialog>
    </div>
  );
};

export default Careers;
