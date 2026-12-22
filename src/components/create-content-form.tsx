'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";
import { ColorSquares } from '@/components/color-squares';
import { paletteFor, paletteStyle } from '@/lib/palettes';

const MAX_TEXT = 500;

const segmentSchema = z.object({
  imageUrl: z.string().min(1, { message: 'Add a link to an image.' }).url({ message: 'This is not a full link. It should start with https://' }),
  audioUrl: z.string().url({ message: 'This is not a full link. It should start with https://' }).optional().or(z.literal('')),
  text: z.string().min(5, {
    message: 'Write at least 5 characters.',
  }).max(MAX_TEXT, {
    message: `Keep it to ${MAX_TEXT} characters.`
  }),
});

const formSchema = z.object({
  segments: z.array(segmentSchema).min(1, { message: 'A post needs at least one part.' }),
});

const emptyPart = { imageUrl: '', audioUrl: '', text: '' };

export function CreateContentForm() {
  const { toast } = useToast();
  const [shown, setShown] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { segments: [emptyPart] },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "segments" });
  const written = useWatch({ control: form.control, name: 'segments' });
  const current = Math.min(shown, fields.length - 1);
  const preview = written[current] ?? emptyPart;

  function onSubmit() {
    toast({
      title: 'Your post is complete',
      description: 'This is a demo, so it was not saved or published.',
    });
  }

  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <h1 className="text-5xl font-semibold tracking-tight">Create a post</h1>
        <p className="mt-2 max-w-prose">Each part is one image with words over colour. Nothing you write here is saved or published.</p>

        <Form {...form}>
          <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-10">
            {fields.map((part, index) => (
              <fieldset key={part.id} className="space-y-5" onFocus={() => setShown(index)}>
                <legend className="sr-only">Part {index + 1}</legend>
                {fields.length > 1 && (
                  <div className="flex items-center justify-between border-t-2 border-foreground pt-3">
                    <h2 className="text-2xl font-semibold">Part {index + 1}</h2>
                    <Button type="button" variant="outline" size="sm" onClick={() => remove(index)}>Remove part {index + 1}</Button>
                  </div>
                )}
                <FormField
                  control={form.control}
                  name={`segments.${index}.text`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex justify-between gap-4">
                        <span>Words</span>
                        <span className="font-normal">{field.value.length} of {MAX_TEXT}</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea rows={4} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`segments.${index}.imageUrl`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Link to an image</FormLabel>
                      <FormControl>
                        <Input type="url" inputMode="url" placeholder="https://" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`segments.${index}.audioUrl`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Link to background music (optional)</FormLabel>
                      <FormControl>
                        <Input type="url" inputMode="url" placeholder="https://" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </fieldset>
            ))}

            <div className="flex flex-wrap gap-3">
              <Button type="submit">Check my post</Button>
              <Button type="button" variant="outline" onClick={() => { append(emptyPart); setShown(fields.length); }}>Add another part</Button>
            </div>
          </form>
        </Form>
      </div>

      <section aria-label="Preview" className="md:sticky md:top-6 md:self-start" style={paletteStyle(paletteFor(0, current % 2 === 1))}>
        <div className="bg-[color:var(--outer)] p-[7%]">
          <ColorSquares
            className="aspect-square"
            text={preview.text || 'Your words show up here as you type.'}
            imageUrl={segmentSchema.shape.imageUrl.safeParse(preview.imageUrl).success ? preview.imageUrl : undefined}
          />
        </div>
        <p className="mt-3 text-base">Preview{fields.length > 1 ? ` of part ${current + 1}` : ''}</p>
      </section>
    </div>
  );
}
