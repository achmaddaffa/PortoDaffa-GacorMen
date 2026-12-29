import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    Camera,
    ChevronRight,
    ExternalLink,
    FileText,
    FolderKanban,
    GraduationCap,
    KeyRound,
    Link2,
    Mail,
    Target,
    User,
    Wrench,
} from 'lucide-react';

const cardClass = 'bg-slate-900/80 border border-slate-800 rounded-2xl divide-y divide-slate-800 overflow-hidden';

export default function Dashboard({ profile, stats = {}, recentMessages = [] }) {
    const unread = stats.unreadMessagesCount ?? 0;

    const groups = [
        {
            title: 'Profil',
            items: [
                { label: 'Foto profil', info: profile?.avatar_src ? 'Sudah diunggah' : 'Belum ada foto', href: '/admin/profile-setting#foto', icon: Camera },
                { label: 'CV (PDF)', info: profile?.resume_path ? 'CV unggahan aktif' : 'CV bawaan website', href: '/admin/profile-setting#cv', icon: FileText },
                { label: 'Nama, headline & bio', info: profile?.full_name, href: '/admin/profile-setting#identitas', icon: User },
                { label: 'Pendidikan & fokus', info: profile?.university, href: '/admin/profile-setting#pendidikan', icon: GraduationCap },
                { label: 'Tujuan karier', info: profile?.internship_seeking, href: '/admin/profile-setting#tujuan', icon: Target },
                { label: 'Kontak & link', info: profile?.email, href: '/admin/profile-setting#kontak', icon: Link2 },
            ],
        },
        {
            title: 'Konten',
            items: [
                { label: 'Proyek', info: `${stats.totalProjects ?? 0} proyek`, href: '/admin/projects', icon: FolderKanban },
                { label: 'Skill', info: `${stats.totalSkills ?? 0} skill`, href: '/admin/skills', icon: Wrench },
                { label: 'Riwayat pendidikan & organisasi', info: `${stats.totalExperiences ?? 0} riwayat`, href: '/admin/experiences', icon: GraduationCap },
                { label: 'Pesan masuk', info: unread ? `${unread} belum dibaca` : 'Semua sudah dibaca', href: '/admin/messages', icon: Mail },
                { label: 'Akun & password', info: 'Email login dan password', href: '/profile', icon: KeyRound },
            ],
        },
    ];

    return (
        <AdminLayout title="Dashboard">
            <Head title="Dashboard" />

            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-white">Halo, {profile?.full_name || 'Admin'}</h1>
                        <p className="text-sm text-slate-400">Pilih bagian yang ingin diubah.</p>
                    </div>
                    <a
                        href="/"
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-semibold inline-flex items-center gap-2 transition"
                    >
                        Lihat website
                        <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                </div>

                {groups.map((group) => (
                    <section key={group.title} className="space-y-2">
                        <h2 className="text-sm font-semibold text-slate-300">{group.title}</h2>
                        <div className={cardClass}>
                            {group.items.map(({ label, info, href, icon: Icon }) => (
                                <Link key={label} href={href} className="flex items-center gap-4 px-4 py-3.5 hover:bg-slate-800/60 transition">
                                    <Icon className="w-5 h-5 shrink-0 text-cyan-400" />
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-medium text-white">{label}</span>
                                        <span className="block text-xs text-slate-400 truncate">{info || 'Belum diisi'}</span>
                                    </span>
                                    <ChevronRight className="w-4 h-4 shrink-0 text-slate-500" />
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}

                {recentMessages.length > 0 && (
                    <section className="space-y-2">
                        <h2 className="text-sm font-semibold text-slate-300">Pesan terbaru</h2>
                        <div className={cardClass}>
                            {recentMessages.map((msg) => (
                                <Link key={msg.id} href="/admin/messages" className="block px-4 py-3 hover:bg-slate-800/60 transition">
                                    <span className="block text-sm font-medium text-white">
                                        {msg.name}
                                        {!msg.is_read && <span className="ml-2 text-xs text-rose-300">Baru</span>}
                                    </span>
                                    <span className="block text-xs text-slate-400 truncate">{msg.message}</span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </AdminLayout>
    );
}
