import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, useForm, usePage, usePoll } from '@inertiajs/react';
import { FormEvent, useEffect } from 'react';

interface Report {
    id: number;
    user_email: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    file_path: string | null;
    error_message: string | null;
    created_at: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Reports',
        href: '/reports',
    },
];

export default function ReportsIndex({ reports = [] }: { reports: Report[] }) {
    const { auth } = usePage<SharedData>().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        user_email: auth.user?.email ?? '',
    });

    const hasActiveReports = reports.some(
        (r) => r.status === 'pending' || r.status === 'processing',
    );

    const { start, stop } = usePoll(
        3000,
        { only: ['reports'] },
        { autoStart: hasActiveReports },
    );

    useEffect(() => {
        if (hasActiveReports) {
            start();
        } else {
            stop();
        }
    }, [hasActiveReports, start, stop]);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/reports', {
            preserveScroll: true,
            onSuccess: () => reset('user_email'),
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Звіти" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Картка з формою */}
                <div className="max-w-xl rounded-xl border border-sidebar-border/70 bg-card p-6 shadow-xs dark:border-sidebar-border">
                    <h2 className="text-lg font-semibold">Замовити новий звіт</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Вкажіть email, на який потрібно надіслати готовий файл звіту.
                    </p>

                    <form onSubmit={submit} className="mt-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="user_email">Email отримувача</Label>
                            <Input
                                id="user_email"
                                type="email"
                                placeholder="user@example.com"
                                value={data.user_email}
                                onChange={(e) => setData('user_email', e.target.value)}
                                required
                            />
                            {errors.user_email && (
                                <p className="text-sm text-red-500">{errors.user_email}</p>
                            )}
                        </div>

                        <Button type="submit" disabled={processing}>
                            {processing ? 'Створення...' : 'Створити звіт'}
                        </Button>
                    </form>
                </div>

                {/* Таблиця останніх звітів */}
                <div className="rounded-xl border border-sidebar-border/70 bg-card p-6 shadow-xs dark:border-sidebar-border">
                    <h3 className="mb-4 text-base font-semibold">Останні звіти</h3>

                    {reports.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Поки що немає створених звітів.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b text-muted-foreground">
                                <tr>
                                    <th className="pb-2">ID</th>
                                    <th className="pb-2">Email</th>
                                    <th className="pb-2">Статус</th>
                                    <th className="pb-2">Результат</th>
                                </tr>
                                </thead>
                                <tbody className="divide-y">
                                {reports.map((report) => (
                                    <tr key={report.id}>
                                        <td className="py-3 font-medium">#{report.id}</td>
                                        <td className="py-3">{report.user_email}</td>
                                        <td className="py-3">
                                                <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium">
                                                    {report.status}
                                                </span>
                                        </td>
                                        <td className="py-3">
                                            {report.status === 'completed' && report.file_path && (
                                                <a
                                                    href={report.file_path}
                                                    className="text-primary underline"
                                                    download
                                                >
                                                    Завантажити
                                                </a>
                                            )}
                                            {report.status === 'failed' && (
                                                <span className="text-red-500">
                                                        {report.error_message || 'Помилка'}
                                                    </span>
                                            )}
                                            {(report.status === 'pending' ||
                                                report.status === 'processing') && (
                                                <span className="text-muted-foreground">
                                                        Очікуйте...
                                                    </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
