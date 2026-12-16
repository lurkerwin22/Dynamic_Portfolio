import { Head, Link } from '@inertiajs/react';
import { Pencil, Plus, Sparkles } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import ConfirmDelete from '@/components/admin/confirm-delete';
import EmptyState from '@/components/admin/empty-state';
import PageHeader from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import admin from '@/routes/admin';
import type { SkillCategory } from '@/types';

export default function SkillsIndex({
    categories,
}: {
    categories: SkillCategory[];
}) {
    const addCategory = (
        <Button asChild variant={categories.length ? 'outline' : 'default'}>
            <Link href={admin.skillCategories.create()}>
                <Plus />
                Add category
            </Link>
        </Button>
    );

    return (
        <>
            <Head title="Skills" />
            <AdminPage>
                <PageHeader
                    title="Skills"
                    description="Skills are grouped by category on your portfolio. Empty categories are hidden."
                    actions={categories.length > 0 && addCategory}
                />

                {categories.length === 0 ? (
                    <EmptyState
                        icon={Sparkles}
                        title="No skill categories yet"
                        description="Create a category such as “Languages” or “Frameworks”, then add skills to it."
                        action={addCategory}
                    />
                ) : (
                    <div className="grid gap-4 lg:grid-cols-2">
                        {categories.map((category) => (
                            <section
                                key={category.id}
                                className="rounded-xl border bg-card"
                            >
                                <header className="flex items-center justify-between gap-2 border-b px-4 py-3">
                                    <h2 className="font-medium">
                                        {category.name}
                                    </h2>
                                    <div className="flex items-center">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            asChild
                                        >
                                            <Link
                                                href={admin.skills.create({
                                                    query: {
                                                        category: category.id,
                                                    },
                                                })}
                                            >
                                                <Plus />
                                                Skill
                                            </Link>
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            asChild
                                        >
                                            <Link
                                                href={admin.skillCategories.edit(
                                                    category.id,
                                                )}
                                                aria-label="Edit category"
                                            >
                                                <Pencil />
                                            </Link>
                                        </Button>
                                        <ConfirmDelete
                                            url={
                                                admin.skillCategories.destroy(
                                                    category.id,
                                                ).url
                                            }
                                            title={`Delete “${category.name}”?`}
                                            description="All skills in this category will be deleted too."
                                        />
                                    </div>
                                </header>
                                {category.skills.length === 0 ? (
                                    <p className="px-4 py-4 text-sm text-muted-foreground">
                                        No skills in this category yet.
                                    </p>
                                ) : (
                                    <ul className="flex flex-wrap gap-2 p-4">
                                        {category.skills.map((skill) => (
                                            <li
                                                key={skill.id}
                                                className="flex items-center rounded-md border bg-background pl-3 text-sm"
                                            >
                                                <Link
                                                    href={admin.skills.edit(
                                                        skill.id,
                                                    )}
                                                    className="py-1 hover:underline"
                                                >
                                                    {skill.name}
                                                </Link>
                                                <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                                                    {skill.level}
                                                </span>
                                                <ConfirmDelete
                                                    url={
                                                        admin.skills.destroy(
                                                            skill.id,
                                                        ).url
                                                    }
                                                    title={`Delete “${skill.name}”?`}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}
                    </div>
                )}
            </AdminPage>
        </>
    );
}

SkillsIndex.layout = {
    breadcrumbs: [{ title: 'Skills', href: admin.skills.index() }],
};
