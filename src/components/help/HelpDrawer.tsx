import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { HelpCircle, X, CheckCircle, Lightbulb, BookOpen, MessageCircle } from 'lucide-react';
import { useUIStore } from '@/store';
import type { HelpContent } from '@/types';

interface HelpDrawerProps {
  content: HelpContent;
  trigger?: React.ReactNode;
}

export function HelpDrawer({ content, trigger }: HelpDrawerProps) {
  const { isHelpDrawerOpen, setHelpDrawerOpen } = useUIStore();

  return (
    <Drawer open={isHelpDrawerOpen} onOpenChange={setHelpDrawerOpen}>
      <DrawerTrigger asChild>
        {trigger || (
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <HelpCircle className="h-4 w-4" />
            Help
          </Button>
        )}
      </DrawerTrigger>
      <DrawerContent className="max-w-md mx-auto">
        <DrawerHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <DrawerTitle className="flex items-center gap-2 text-xl">
              <BookOpen className="h-5 w-5 text-primary" />
              {content.title}
            </DrawerTitle>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setHelpDrawerOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DrawerHeader>
        <ScrollArea className="h-[60vh] px-6 py-4">
          <div className="space-y-6">
            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              {content.description}
            </p>

            {/* Steps */}
            {content.steps && content.steps.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Steps to Follow
                </h4>
                <ol className="space-y-2">
                  {content.steps.map((step, index) => (
                    <li 
                      key={index} 
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Tips */}
            {content.tips && content.tips.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  Pro Tips
                </h4>
                <ul className="space-y-2">
                  {content.tips.map((tip, index) => (
                    <li 
                      key={index} 
                      className="flex gap-2 text-sm text-muted-foreground"
                    >
                      <span className="text-amber-500 mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* FAQs */}
            {content.faqs && content.faqs.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-blue-500" />
                  Frequently Asked Questions
                </h4>
                <div className="space-y-3">
                  {content.faqs.map((faq, index) => (
                    <div key={index} className="bg-muted/50 rounded-lg p-3">
                      <p className="font-medium text-sm mb-1">{faq.question}</p>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Links */}
            {content.relatedLinks && content.relatedLinks.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold">Related Resources</h4>
                <div className="flex flex-wrap gap-2">
                  {content.relatedLinks.map((link, index) => (
                    <Button 
                      key={index} 
                      variant="outline" 
                      size="sm"
                      asChild
                    >
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.title}
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}

export function HelpButton({ content }: { content: HelpContent }) {
  const { setCurrentHelpContent, toggleHelpDrawer } = useUIStore();

  const handleClick = () => {
    setCurrentHelpContent(content);
    toggleHelpDrawer();
  };

  return (
    <Button 
      variant="outline" 
      size="sm" 
      className="gap-2"
      onClick={handleClick}
    >
      <HelpCircle className="h-4 w-4" />
      Help
    </Button>
  );
}
