
'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Eye,
  PlusCircle,
  ChevronDown,
  User,
  Mail,
  Phone,
  CaseSensitive,
  MessageSquare,
  ListOrdered,
  Paperclip,
  ImageIcon,
  Mic,
  VideoIcon,
  Link as LinkIcon,
  CircleDot,
  CheckSquare,
  Star,
  Signature,
  Calendar,
  X,
  Monitor,
  Smartphone,
  Ban,
  Palette,
  Type,
  Maximize,
  LayoutPanelLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from '@/lib/utils';
import { DndContext, useDraggable, useDroppable, closestCenter, DragEndEvent, DragStartEvent, DragOverEvent, UniqueIdentifier } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';

const fieldGroups = [
    {
        name: 'Campos de Contato',
        icon: User,
        fields: [
            { id: 'contact-name', name: 'Nome', icon: User, type: 'text' },
            { id: 'contact-email', name: 'Email', icon: Mail, type: 'email' },
            { id: 'contact-phone', name: 'Telefone', icon: Phone, type: 'tel' },
        ]
    },
    {
        name: 'Campos de Texto',
        icon: CaseSensitive,
        fields: [
            { id: 'text-short', name: 'Texto Curto', icon: CaseSensitive, type: 'text' },
            { id: 'text-long', name: 'Texto Longo', icon: MessageSquare, type: 'textarea' },
            { id: 'text-number', name: 'Número', icon: ListOrdered, type: 'number' },
        ]
    },
    {
        name: 'Campos de Escolha',
        icon: CheckSquare,
        fields: [
            { id: 'choice-single', name: 'Escolha Única', icon: CircleDot, type: 'radio' },
            { id: 'choice-multiple', name: 'Múltipla Escolha', icon: CheckSquare, type: 'checkbox' },
            { id: 'choice-dropdown', name: 'Dropdown', icon: ChevronDown, type: 'select' },
        ]
    },
    {
        name: 'Campos de Mídia',
        icon: ImageIcon,
        fields: [
            { id: 'media-file', name: 'Upload de Arquivo', icon: Paperclip, type: 'file' },
            { id: 'media-image', name: 'Upload de Imagem', icon: ImageIcon, type: 'file', accept: 'image/*' },
            { id: 'media-video', name: 'Gravação de Vídeo', icon: VideoIcon, type: 'unsupported' },
        ]
    },
    {
        name: 'Outros Campos',
        icon: PlusCircle,
        fields: [
            { id: 'other-date', name: 'Data', icon: Calendar, type: 'date' },
            { id: 'other-rating', name: 'Avaliação', icon: Star, type: 'rating' },
            { id: 'other-signature', name: 'Assinatura', icon: Signature, type: 'unsupported' },
            { id: 'other-link', name: 'Link', icon: LinkIcon, type: 'url' },
        ]
    }
];

const allFields = fieldGroups.flatMap(g => g.fields);

const DraggableField = ({ field }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: field.id, 
        data: { field, isDraggableField: true },
    });

    const style = {
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 999 : 'auto',
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="flex items-center gap-3 p-3 rounded-md bg-muted/50 cursor-grab active:cursor-grabbing border border-transparent hover:border-primary/50 transition-colors"
        >
            <field.icon className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">{field.name}</span>
        </div>
    );
};


const FormFieldComponent = ({ field, styles }) => {
    const commonProps = {
        id: field.id,
        placeholder: field.name,
        style: {
            backgroundColor: styles.inputBgColor,
            borderColor: styles.inputBorderColor,
            color: styles.bodyColor,
        }
    };
    switch (field.type) {
        case 'textarea':
            return <Textarea {...commonProps} />;
        case 'select':
            return (
                <Select>
                    <SelectTrigger id={field.id} style={commonProps.style}>
                        <SelectValue placeholder={`Selecione ${field.name.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Opção 1</SelectItem>
                        <SelectItem value="option2">Opção 2</SelectItem>
                    </SelectContent>
                </Select>
            );
        case 'checkbox':
            return <div className="flex items-center space-x-2"><Checkbox id={field.id} /><label htmlFor={field.id} style={{ color: styles.bodyColor }}>{field.name}</label></div>;
        case 'radio':
            return (
                <RadioGroup defaultValue="option-one">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option-one" id="r1" />
                        <Label htmlFor="r1" style={{ color: styles.bodyColor }}>Opção 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option-two" id="r2" />
                        <Label htmlFor="r2" style={{ color: styles.bodyColor }}>Opção 2</Label>
                    </div>
                </RadioGroup>
            );
        case 'rating':
            return <div className="flex items-center gap-1">{[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 text-yellow-400" />)}</div>;
        case 'unsupported':
             return (
                <div className="flex items-center gap-3 p-3 rounded-md bg-muted/20 border-dashed border-border text-muted-foreground">
                    <Ban className="h-5 w-5" />
                    <span>{field.name} (não suportado no editor)</span>
                </div>
            );
        default:
            return <Input {...commonProps} type={field.type} accept={field.accept} />;
    }
};

const SortableFormField = ({ field, onRemove, styles }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: field.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="p-4 bg-transparent rounded-lg relative group">
            <div className="w-full space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: styles.bodyColor, opacity: 0.5 }}></div>
                  <Label htmlFor={field.id} style={{ fontFamily: styles.bodyFont, color: styles.bodyColor }}>{field.name}</Label>
                </div>
                <FormFieldComponent field={field} styles={styles} />
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100"
                onClick={() => onRemove(field.id)}
            >
                <X className="h-4 w-4" />
            </Button>
        </div>
    );
};

const FormCard = ({ formFields, setFormFields, styles }) => {
    const { setNodeRef, isOver } = useDroppable({
        id: 'droppable-form',
    });

    const removeField = (id) => {
        setFormFields(fields => fields.filter(f => f.id !== id));
    };
    
    const formStyle = {
        backgroundColor: styles.formBgColor,
        fontFamily: styles.bodyFont,
        padding: `${styles.padding}px`,
        borderRadius: `${styles.borderRadius}px`,
        maxWidth: `${styles.maxWidth}%`,
    };

    const hasBorder = styles.formBgColor !== '#0f0f0f';

    return (
        <Card ref={setNodeRef} style={formStyle} className={cn("w-full bg-card/80 backdrop-blur-sm mx-auto transition-all m-4", isOver && "border-primary shadow-primary/20 shadow-lg", hasBorder && "border-border/30")}>
            <CardHeader>
                <CardTitle style={{ fontFamily: styles.titleFont, color: styles.titleColor }}>Contato</CardTitle>
                <CardDescription style={{ fontFamily: styles.bodyFont, color: styles.descriptionColor }}>
                  Preencha os campos abaixo para entrar em contato.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {formFields.length === 0 ? (
                    <div className="text-center text-muted-foreground py-12 border-2 border-dashed border-border/50 rounded-lg">
                        <p>Arraste e solte os campos aqui</p>
                    </div>
                ) : (
                    <SortableContext items={formFields.map(f => f.id)} strategy={verticalListSortingStrategy}>
                        <div className="space-y-4">
                            {formFields.map(field => (
                                <SortableFormField key={field.id} field={field} onRemove={removeField} styles={styles} />
                            ))}
                        </div>
                    </SortableContext>
                )}
            </CardContent>
            <CardFooter>
                <Button type="submit" className="w-full" style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor }}>
                  Enviar Mensagem
                </Button>
            </CardFooter>
        </Card>
    );
};


const WebsitePreview = ({ children }) => (
  <div className="w-full h-full bg-background overflow-y-auto rounded-lg border border-border/30 shadow-2xl" style={{ backgroundColor: '#0f0f0f' }}>
      <header className="flex justify-between items-center py-3 px-6 border-b border-border/30 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
        <div className="text-sm font-mono bg-muted/50 px-4 py-1 rounded-md">meusiteincrivel.com</div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span>Home</span>
          <span>Sobre</span>
          <span className="text-primary font-bold">Contato</span>
        </div>
      </header>
      <main className="p-0">
        <div className="mt-12 flex items-center justify-center">
            {children}
        </div>
      </main>
  </div>
);

const StyleControl = ({ label, children, icon: Icon }) => (
    <div className="space-y-2">
        <Label className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4" /> {label}</Label>
        {children}
    </div>
);


export default function EditorPage() {
  const [isPreview, setIsPreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'pc' | 'mobile'>('pc');
  const [formFields, setFormFields] = useState<any[]>([]);
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [styles, setStyles] = useState({
      formBgColor: '#121212',
      titleColor: '#FFFFFF',
      descriptionColor: '#A0A0A0',
      bodyColor: '#FFFFFF',
      buttonBgColor: '#7DF9FF',
      buttonTextColor: '#121212',
      inputBgColor: '#1F1F1F',
      inputBorderColor: '#333333',
      titleFont: 'Space Grotesk',
      bodyFont: 'Inter',
      maxWidth: 100,
      padding: 24,
      borderRadius: 8
  });

  const handleStyleChange = (key, value) => {
    setStyles(prev => ({ ...prev, [key]: value }));
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id);
  };
  
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;

    if (!over) return;
    
    const isDraggableField = active.data.current?.isDraggableField;
    const isOverForm = over.id === 'droppable-form';
    
    // Check if it's a new field being dragged over the form
    if (isDraggableField && isOverForm) {
        const fieldData = active.data.current.field;
        // Check if a temporary placeholder for this field already exists
        const isPlaceholder = formFields.some(f => f.id === active.id);
        if (!isPlaceholder) {
             setFormFields(currentFields => [...currentFields, { ...fieldData, id: active.id }]);
        }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);
  
      // Dragged outside of any droppable area
      if (!over) {
          setFormFields((fields) => fields.filter((f) => f.id !== active.id || !active.data.current?.isDraggableField));
          return;
      }
  
      const isDraggableField = active.data.current?.isDraggableField;
      const activeId = active.id;
      const overId = over.id;
  
      setFormFields((fields) => {
          const oldIndex = fields.findIndex((f) => f.id === activeId);
          
          if (oldIndex !== -1) {
              if (isDraggableField) {
                  // Finalizing a new field drop
                  const fieldData = active.data.current.field;
                  const newId = `${fieldData.id}-${Date.now()}`;
                  const newFields = [...fields];
                  
                  // Find drop position
                   const overIndex = fields.findIndex((f) => f.id === overId);
                   const finalIndex = overIndex !== -1 ? (overId === 'droppable-form' ? newFields.length-1 : overIndex) : newFields.length -1;
                 
                  newFields[oldIndex] = { ...fieldData, id: newId };
                  
                  if (oldIndex !== finalIndex) {
                       return arrayMove(newFields, oldIndex, finalIndex);
                  }
                  return newFields;

              } else if (activeId !== overId) { 
                  // Reordering an existing field
                  const newIndex = fields.findIndex((item) => item.id === overId);
                  if (newIndex !== -1) {
                      return arrayMove(fields, oldIndex, newIndex);
                  }
              }
          }
          return fields;
      });
  };

  if (isPreview) {
      return (
        <div className="flex flex-col h-screen bg-muted/30">
             <header className="p-4 flex items-center justify-between z-10 bg-background/20 backdrop-blur-sm border-b border-border/30">
                <div className="flex items-center gap-4">
                    <Button
                        variant={previewDevice === 'pc' ? 'secondary' : 'ghost'}
                        size="icon"
                        onClick={() => setPreviewDevice('pc')}
                        className="h-9 w-9"
                    >
                        <Monitor className="h-5 w-5" />
                    </Button>
                    <Button
                        variant={previewDevice === 'mobile' ? 'secondary' : 'ghost'}
                        size="icon"
                        onClick={() => setPreviewDevice('mobile')}
                        className="h-9 w-9"
                    >
                        <Smartphone className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsPreview(false)}
                        className="bg-background/80 backdrop-blur-sm"
                    >
                        <X className="mr-2 h-4 w-4" /> Voltar ao Editor
                    </Button>
                </div>
            </header>
            <div className="flex-1 flex items-center justify-center overflow-auto">
               <div className={cn(
                  "transition-all duration-300 ease-in-out flex-shrink-0",
                  previewDevice === 'pc'
                      ? 'w-full max-w-7xl h-full p-4'
                      : 'w-[390px] h-[844px] border-[14px] border-black rounded-[50px] relative'
              )}>
                  {previewDevice === 'mobile' && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-black rounded-b-2xl z-20">
                        <div className="w-16 h-2 bg-gray-800 rounded-full mx-auto mt-2"></div>
                      </div>
                  )}
                   <div className={cn(
                     "w-full h-full",
                     previewDevice === 'mobile' ? 'rounded-[36px] overflow-hidden' : ''
                   )}>
                      <WebsitePreview>
                          <FormCard formFields={formFields} setFormFields={setFormFields} styles={styles} />
                      </WebsitePreview>
                   </div>
              </div>
            </div>
        </div>
      )
  }

  return (
    <DndContext 
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        collisionDetection={closestCenter}
    >
    <div className="flex h-screen bg-background">
      <aside className="w-80 border-r border-border/20 flex flex-col bg-card">
        <Tabs defaultValue="fields" className="w-full flex flex-col flex-1">
          <TabsList className="grid w-full grid-cols-2 m-2">
            <TabsTrigger value="fields">Campos</TabsTrigger>
            <TabsTrigger value="style">Estilo</TabsTrigger>
          </TabsList>
          <TabsContent value="fields" className="flex-1 overflow-y-auto">
             <header className="p-4 border-b border-border/20">
                <h2 className="text-lg font-semibold">Campos Disponíveis</h2>
                <p className="text-sm text-muted-foreground">Arraste para adicionar ao seu formulário</p>
             </header>
             <Accordion type="multiple" defaultValue={['Campos de Contato', 'Campos de Texto']} className="w-full">
                  {fieldGroups.map(group => (
                      <AccordionItem value={group.name} key={group.name} className="border-b-0 px-2">
                          <AccordionTrigger className="px-2 py-3 text-sm font-medium hover:no-underline text-muted-foreground">
                             <div className="flex items-center gap-2">{group.name}</div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-3">
                             <div className="space-y-2">
                               {group.fields.map(field => (
                                  <DraggableField key={field.id} field={field} />
                               ))}
                             </div>
                          </AccordionContent>
                      </AccordionItem>
                  ))}
              </Accordion>
          </TabsContent>
          <TabsContent value="style" className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="space-y-4">
                    <StyleControl label="Cores" icon={Palette}>
                        <div className="grid grid-cols-2 gap-4">
                            <div><Label className="text-xs">Fundo Form.</Label><Input type="color" value={styles.formBgColor} onChange={e => handleStyleChange('formBgColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Título</Label><Input type="color" value={styles.titleColor} onChange={e => handleStyleChange('titleColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Descrição</Label><Input type="color" value={styles.descriptionColor} onChange={e => handleStyleChange('descriptionColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Texto Corpo</Label><Input type="color" value={styles.bodyColor} onChange={e => handleStyleChange('bodyColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Fundo Botão</Label><Input type="color" value={styles.buttonBgColor} onChange={e => handleStyleChange('buttonBgColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Texto Botão</Label><Input type="color" value={styles.buttonTextColor} onChange={e => handleStyleChange('buttonTextColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Fundo Campo</Label><Input type="color" value={styles.inputBgColor} onChange={e => handleStyleChange('inputBgColor', e.target.value)} /></div>
                            <div><Label className="text-xs">Borda Campo</Label><Input type="color" value={styles.inputBorderColor} onChange={e => handleStyleChange('inputBorderColor', e.target.value)} /></div>
                        </div>
                    </StyleControl>
                    <StyleControl label="Fontes" icon={Type}>
                        <Select value={styles.titleFont} onValueChange={value => handleStyleChange('titleFont', value)}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                                <SelectItem value="Inter">Inter</SelectItem>
                                <SelectItem value="system-ui">System UI</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={styles.bodyFont} onValueChange={value => handleStyleChange('bodyFont', value)}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Inter">Inter</SelectItem>
                                <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                                <SelectItem value="system-ui">System UI</SelectItem>
                            </SelectContent>
                        </Select>
                    </StyleControl>
                    <StyleControl label="Tamanho" icon={Maximize}>
                        <div className="space-y-1">
                            <Label className="text-xs">Largura Máx. ({styles.maxWidth}%)</Label>
                            <Slider value={[styles.maxWidth]} onValueChange={([val]) => handleStyleChange('maxWidth', val)} max={100} min={30} step={1} />
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs">Bordas ({styles.borderRadius}px)</Label>
                            <Slider value={[styles.borderRadius]} onValueChange={([val]) => handleStyleChange('borderRadius', val)} max={32} min={0} step={1} />
                        </div>
                    </StyleControl>
                    <StyleControl label="Espaçamento" icon={LayoutPanelLeft}>
                        <div className="space-y-1">
                            <Label className="text-xs">Padding Interno ({styles.padding}px)</Label>
                            <Slider value={[styles.padding]} onValueChange={([val]) => handleStyleChange('padding', val)} max={64} min={8} step={1} />
                        </div>
                    </StyleControl>
                </div>
          </TabsContent>
        </Tabs>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-4">
             <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div>
              <h1 className="text-xl font-bold font-headline">Editor: Formulário Principal</h1>
              <p className="text-sm text-muted-foreground">Adicione e configure os campos abaixo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsPreview(true)}>
                <Eye className="mr-2 h-4 w-4" /> Visualizar Formulário
            </Button>
            <Button variant="default" size="sm"><Save className="mr-2 h-4 w-4" /> Salvar Alterações</Button>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto bg-muted/20 flex items-center justify-center">
             <FormCard formFields={formFields} setFormFields={setFormFields} styles={styles} />
        </div>
      </main>
    </div>
    </DndContext>
  );
}
