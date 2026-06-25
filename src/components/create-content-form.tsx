
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { UploadCloud, Music2, Type, PlusCircle, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';
import { Separator } from '@/components/ui/separator';

const segmentSchema = z.object({
  imageUrl: z.string().url({ message: 'Please enter a valid image URL.' }).min(1, {message: "Image URL is required."}),
  audioUrl: z.string().url({ message: 'Please enter a valid audio URL.' }).optional().or(z.literal('')),
  text: z.string().min(5, {
    message: 'Text must be at least 5 characters.',
  }).max(500, {
    message: 'Text must not exceed 500 characters.'
  }),
});

const formSchema = z.object({
  segments: z.array(segmentSchema).min(1, { message: 'At least one content segment is required.' }),
});

export function CreateContentForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      segments: [{ imageUrl: '', audioUrl: '', text: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "segments"
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Content Submitted!",
      description: "Your creation (with segments) is being processed. (Simulated)",
    });
    // form.reset(); 
    // router.push('/'); 
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-4 md:p-6 space-y-6 bg-card text-card-foreground rounded-lg shadow-xl border border-border">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-headline text-primary flex items-center justify-center">
          <UploadCloud className="mr-3 h-8 w-8 text-accent" />
          Create New Content
        </h1>
        <p className="text-muted-foreground">
          Share your masterpiece! Add one or more segments to your content.
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {fields.map((field, index) => (
            <div key={field.id} className="space-y-6 p-4 border border-dashed border-border rounded-md relative">
              <h2 className="text-xl font-semibold text-accent">Segment {index + 1}</h2>
              <FormField
                control={form.control}
                name={`segments.${index}.imageUrl`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-lg"><UploadCloud className="mr-2 h-5 w-5 text-accent" /> Image URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/your-image.png" {...field} className="bg-input text-foreground focus:ring-accent" />
                    </FormControl>
                    <FormDescription>Link to the image for this segment.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`segments.${index}.audioUrl`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-lg"><Music2 className="mr-2 h-5 w-5 text-accent" /> Background Music URL (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/your-music.mp3" {...field} className="bg-input text-foreground focus:ring-accent" />
                    </FormControl>
                    <FormDescription>Link to background music for this segment.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`segments.${index}.text`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-lg"><Type className="mr-2 h-5 w-5 text-accent" /> Text for Segment</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Craft a captivating message for this segment..."
                        className="resize-none bg-input text-foreground focus:ring-accent min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>This text will be displayed for this segment.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {fields.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => remove(index)}
                  className="absolute top-2 right-2"
                >
                  <Trash2 className="mr-1 h-4 w-4" /> Remove Segment
                </Button>
              )}
            </div>
          ))}
          
          <Button
            type="button"
            variant="outline"
            onClick={() => append({ imageUrl: '', audioUrl: '', text: '' })}
            className="w-full border-accent text-accent hover:bg-accent/10 hover:text-accent"
          >
            <PlusCircle className="mr-2 h-5 w-5" /> Add Another Segment
          </Button>

          <Separator className="my-6"/>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 drop-shadow-neon-primary transition-all">
            <UploadCloud className="mr-2 h-5 w-5" />
            Publish Content
          </Button>
        </form>
      </Form>
    </div>
  );
}
