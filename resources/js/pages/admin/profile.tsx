import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import ImageField from '@/components/admin/image-field';
import ListInput from '@/components/admin/list-input';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import type { Profile } from '@/types';

export default function ProfileEdit({ profile }: { profile: Profile | null }) {
    const form = useForm({
        name: profile?.name ?? '',
        headline: profile?.headline ?? '',
        location: profile?.location ?? '',
        email: profile?.email ?? '',
        intro: profile?.intro ?? '',
        about: profile?.about ?? '',
        interests: (profile?.interests ?? []).join(', '),
        resume_url: profile?.resume_url ?? '',
        avatar: null as File | null,
        remove_avatar: false,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post(admin.profile.update.url(), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.reset('avatar', 'remove_avatar'),
        });
    };

    return (
        <>
            <Head title="Profile & About" />
            <AdminPage narrow>
                <PageHeader
                    title="Profile & About"
                    description="Shown in the Home and About sections of your portfolio."
                />

                <form onSubmit={submit} className="space-y-6">
                    <ImageField
                        id="avatar"
                        label="Profile photo"
                        currentUrl={profile?.avatar_url ?? null}
                        file={form.data.avatar}
                        remove={form.data.remove_avatar}
                        onFileChange={(file) => form.setData('avatar', file)}
                        onRemoveChange={(remove) =>
                            form.setData('remove_avatar', remove)
                        }
                        error={form.errors.avatar}
                    />

                    <div className="grid gap-6 sm:grid-cols-2">
                        <FormField
                            label="Full name"
                            htmlFor="name"
                            error={form.errors.name}
                        >
                            <Input
                                id="name"
                                value={form.data.name}
                                onChange={(e) =>
                                    form.setData('name', e.target.value)
                                }
                                required
                            />
                        </FormField>
                        <FormField
                            label="Headline"
                            htmlFor="headline"
                            error={form.errors.headline}
                            hint="e.g. Computer Science student & full-stack developer"
                            optional
                        >
                            <Input
                                id="headline"
                                value={form.data.headline}
                                onChange={(e) =>
                                    form.setData('headline', e.target.value)
                                }
                            />
                        </FormField>
                        <FormField
                            label="Location"
                            htmlFor="location"
                            error={form.errors.location}
                            optional
                        >
                            <Input
                                id="location"
                                value={form.data.location}
                                onChange={(e) =>
                                    form.setData('location', e.target.value)
                                }
                            />
                        </FormField>
                        <FormField
                            label="Public email"
                            htmlFor="email"
                            error={form.errors.email}
                            hint="Shown in the Contact section."
                            optional
                        >
                            <Input
                                id="email"
                                type="email"
                                value={form.data.email}
                                onChange={(e) =>
                                    form.setData('email', e.target.value)
                                }
                            />
                        </FormField>
                    </div>

                    <FormField
                        label="Introduction"
                        htmlFor="intro"
                        error={form.errors.intro}
                        hint="One or two sentences for the top of the page."
                        optional
                    >
                        <Textarea
                            id="intro"
                            rows={3}
                            value={form.data.intro}
                            onChange={(e) =>
                                form.setData('intro', e.target.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label="About me"
                        htmlFor="about"
                        error={form.errors.about}
                        hint="Your short biography. Blank lines start a new paragraph."
                        optional
                    >
                        <Textarea
                            id="about"
                            rows={7}
                            value={form.data.about}
                            onChange={(e) =>
                                form.setData('about', e.target.value)
                            }
                        />
                    </FormField>

                    <ListInput
                        id="interests"
                        label="Interests"
                        value={form.data.interests}
                        onChange={(value) => form.setData('interests', value)}
                        errors={form.errors}
                        hint="Separate with commas, e.g. AI agents, Robotics, Simulation games"
                    />

                    <FormField
                        label="CV / résumé link"
                        htmlFor="resume_url"
                        error={form.errors.resume_url}
                        hint="A public link to your CV (Google Drive, PDF…)."
                        optional
                    >
                        <Input
                            id="resume_url"
                            type="url"
                            placeholder="https://"
                            value={form.data.resume_url}
                            onChange={(e) =>
                                form.setData('resume_url', e.target.value)
                            }
                        />
                    </FormField>

                    <FormActions processing={form.processing} />
                </form>
            </AdminPage>
        </>
    );
}

ProfileEdit.layout = {
    breadcrumbs: [{ title: 'Profile & About', href: admin.profile.edit() }],
};
