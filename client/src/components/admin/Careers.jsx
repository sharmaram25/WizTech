import toast from 'react-hot-toast';
import { useLoad } from '../../hooks/useLoad';
import { deleteApplication, deleteJob, listAllJobs, listApplications, saveJob } from '../../services/content';
import { confirm } from '../../utils/confirm';
import { timeAgo } from '../../utils/time';
import Button from '../ui/Button';
import Field, { Checkbox } from '../ui/Field';
import { LoadError } from '../ui/Notice';
import Manager, { lines } from './Manager';

const TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];

const emptyForm = { title: '', department: '', location: '', type: TYPES[0], description: '', requirements: '', isActive: true };

const toForm = (job) => ({
  title: job.title,
  department: job.department,
  location: job.location,
  type: job.type,
  description: job.description,
  requirements: job.requirements.join('\n'),
  isActive: job.is_active
});

const save = (id, form) =>
  saveJob(id, {
    title: form.title.trim(),
    department: form.department.trim(),
    location: form.location.trim(),
    type: form.type,
    description: form.description.trim(),
    requirements: lines(form.requirements),
    is_active: form.isActive
  });

const Fields = ({ field, checkbox }) => (
  <>
    <Field label="Job title" required maxLength={120} {...field('title')} />
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Department" required maxLength={60} {...field('department')} />
      <Field label="Type" as="select" {...field('type')}>
        {TYPES.map((type) => <option key={type}>{type}</option>)}
      </Field>
    </div>
    <Field label="Location" required maxLength={120} {...field('location')} />
    <Field label="Description" as="textarea" rows={4} required maxLength={5000} {...field('description')} />
    <Field label="What you are looking for" as="textarea" rows={4} hint="One per line" {...field('requirements')} />
    <Checkbox label="Open for applications" {...checkbox('isActive')} />
  </>
);

const Applications = () => {
  const { data: applications, error, reload } = useLoad('admin:applications', listApplications);
  const { data: jobs = [] } = useLoad('admin:jobs', listAllJobs);

  const handleDelete = async (application) => {
    if (!(await confirm({ title: 'Delete this application?', text: `${application.name} would have to apply again.`, action: 'Delete' }))) return;
    try {
      await deleteApplication(application.id);
      toast.success('Application deleted');
      reload();
    } catch (deleteError) {
      toast.error(deleteError.message);
    }
  };

  return (
    <div className="mt-14">
      <h3 className="title mb-5 text-3xl">Applications</h3>
      {error && !applications ? (
        <LoadError what="Applications" onRetry={reload} />
      ) : applications?.length === 0 ? (
        <p className="text-mute">No applications yet.</p>
      ) : (
        <ul className="grid gap-2 lg:grid-cols-2">
          {(applications ?? []).map((application) => (
            <li key={application.id} className="flex flex-col rounded-tile bg-wash p-6">
              <p className="title text-xl">{application.name}</p>
              <p className="mt-1 text-sm text-mute">
                {jobs.find((job) => job.id === application.job_id)?.title}, {timeAgo(application.created_at)}
              </p>
              <p className="mt-4 flex-1 whitespace-pre-line">{application.cover_letter}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
                <a className="flex min-h-[2.75rem] items-center underline underline-offset-4" href={`mailto:${application.email}`}>{application.email}</a>
                {application.phone && <span>{application.phone}</span>}
                {application.resume_url && <a className="flex min-h-[2.75rem] items-center underline underline-offset-4" href={application.resume_url} target="_blank" rel="noreferrer">CV</a>}
                <Button variant="danger" size="sm" className="ml-auto" onClick={() => handleDelete(application)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Careers = () => (
  <Manager
    title="Careers"
    hint="Job openings, and the people who applied."
    noun="job"
    cacheKey="admin:jobs"
    load={listAllJobs}
    emptyForm={emptyForm}
    toForm={toForm}
    save={save}
    remove={deleteJob}
    deleteNote="Its applications go too. To close it instead, edit it and untick “Open for applications”."
    describe={(job) => ({ title: job.title, note: `${job.department}, ${job.type}, ${job.location}`, side: job.is_active ? 'Open' : 'Closed' })}
    Fields={Fields}
  >
    <Applications />
  </Manager>
);

export default Careers;
