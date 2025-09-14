'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Contact() {
    const contactImage = PlaceHolderImages.find(img => img.id === 'contact-us');

  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center">
            <h3 className="text-lg font-semibold text-primary uppercase">Contact Us</h3>
            <h2 className="text-3xl lg:text-4xl font-extrabold font-headline text-gray-900 mt-2">
                Get In Touch
            </h2>
        </div>
        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            {contactImage && (
                <Image
                    src={contactImage.imageUrl}
                    alt={contactImage.description}
                    width={500}
                    height={500}
                    className="object-contain"
                    data-ai-hint={contactImage.imageHint}
                />
            )}
          </div>
          <form className="space-y-6">
            <Input type="text" placeholder="Your Name" className="h-12"/>
            <Input type="email" placeholder="Your Email" className="h-12" />
            <Textarea placeholder="Your Message" rows={6} />
            <Button type="submit" size="lg" className="w-full">Send Message</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
