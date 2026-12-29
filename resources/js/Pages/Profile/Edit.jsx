import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AdminLayout title="Akun & Password">
            <Head title="Akun & Password" />

            <div className="max-w-2xl mx-auto space-y-6">
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                    />
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
                    <UpdatePasswordForm />
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
                    <DeleteUserForm />
                </div>
            </div>
        </AdminLayout>
    );
}
