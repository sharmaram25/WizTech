import { db, run } from './query';

export const listUsers = () => run(db().rpc('list_users'));

export const listRoles = () => run(db().from('roles').select('name, label'));

export const setUserRole = (userId, role) =>
  run(db().rpc('set_user_role', { target: userId, new_role: role }));
