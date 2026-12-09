import { ImageIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import FormField from '@/components/admin/form-field';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

/**
 * File input with a preview of the current (or newly picked) image and an
 * option to remove the stored one.
 */
export default function ImageField({
    id,
    label,
    currentUrl,
    file,
    remove,
    onFileChange,
    onRemoveChange,
    error,
}: {
    id: string;
    label: string;
    currentUrl: string | null;
    file: File | null;
    remove: boolean;
    onFileChange: (file: File | null) => void;
    onRemoveChange: (remove: boolean) => void;
    error?: string;
}) {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreviewUrl(null);

            return;
        }

        const url = URL.createObjectURL(file);
        setPreviewUrl(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);

    const shownUrl = previewUrl ?? (remove ? null : currentUrl);

    return (
        <FormField
            label={label}
            htmlFor={id}
            error={error}
            hint="JPG, PNG or WebP, up to 3 MB."
            optional
        >
            <div className="flex items-start gap-4">
                <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
                    {shownUrl ? (
                        <img
                            src={shownUrl}
                            alt=""
                            className="size-full object-cover"
                        />
                    ) : (
                        <ImageIcon className="size-6 text-muted-foreground" />
                    )}
                </div>
                <div className="grid flex-1 gap-3">
                    <Input
                        id={id}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(event) => {
                            onFileChange(event.target.files?.[0] ?? null);
                            onRemoveChange(false);
                        }}
                    />
                    {currentUrl && !file && (
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id={`${id}-remove`}
                                checked={remove}
                                onCheckedChange={(checked) =>
                                    onRemoveChange(checked === true)
                                }
                            />
                            <Label
                                htmlFor={`${id}-remove`}
                                className="font-normal"
                            >
                                Remove current image
                            </Label>
                        </div>
                    )}
                </div>
            </div>
        </FormField>
    );
}
