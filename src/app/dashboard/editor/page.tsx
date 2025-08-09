

'use client';

import React, { useState, useEffect } from 'react';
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
  PenSquare,
  Trash2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  ArrowRight,
  Mic,
  SlidersHorizontal,
  Clock,
  Timer,
  Fingerprint,
  Route,
  Target,
  Scan,
  UserRound,
  UserCheck,
  Shield,
  ShieldAlert,
  Hash,
  FileText,
  Briefcase,
  Columns,
  Sparkles,
  MousePointerClick,
  Settings2,
  Minus,
  Search,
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
import { DndContext, useDraggable, useDroppable, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { useSidebar } from '@/components/ui/sidebar';
import { Switch } from '@/components/ui/switch';
import { cloneDeep } from 'lodash';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const initialFieldGroups = [
  {
    name: '👤 Informações Pessoais',
    fields: [
      { id: 'personal-name', name: 'Nome completo', description: 'Digite seu nome completo', icon: User, type: 'text' },
      { id: 'personal-email', name: 'Email', description: 'Digite seu endereço de e-mail', icon: Mail, type: 'email' },
      { id: 'personal-phone', name: 'Telefone', description: 'Informe seu número com DDD', icon: Phone, type: 'tel' },
      { id: 'personal-id', name: 'CPF / CNPJ', description: 'Digite seu CPF ou CNPJ válido', icon: Fingerprint, type: 'text' },
      { id: 'personal-job', name: 'Cargo / profissão', description: 'Informe sua profissão ou cargo atual', icon: Briefcase, type: 'text' },
    ]
  },
  {
    name: '📝 Campos de Texto',
    fields: [
      { id: 'text-long', name: 'Mensagem longa', description: 'Escreva sua mensagem, dúvida ou observação', icon: MessageSquare, type: 'textarea' },
      { id: 'text-short', name: 'Texto curto personalizado', description: 'Digite um texto curto ou palavra-chave', icon: CaseSensitive, type: 'text' },
      { id: 'text-number', name: 'Número', description: 'Digite um número (ex: idade, quantidade, valor etc.)', icon: ListOrdered, type: 'number' },
    ]
  },
  {
    name: '📂 Uploads e Mídia',
    fields: [
      { id: 'media-file', name: 'Upload de arquivos', description: 'Anexe um arquivo (PDF, DOC, PNG etc.)', icon: Paperclip, type: 'file' },
      { id: 'media-image', name: 'Imagem', description: 'Envie uma imagem ou tire uma foto agora', icon: ImageIcon, type: 'file', accept: 'image/*' },
      { id: 'media-audio', name: 'Gravação de áudio', description: 'Grave um áudio diretamente aqui', icon: Mic, type: 'unsupported' },
      { id: 'media-video', name: 'Gravação de vídeo', description: 'Grave ou envie um vídeo (webcam ou tela)', icon: VideoIcon, type: 'unsupported' },
      { id: 'media-link', name: 'Link (URL externa)', description: 'Cole aqui o link (ex: site, portfólio, rede social)', icon: LinkIcon, type: 'url' },
    ]
  },
  {
    name: '🎛️ Escolhas e Interações',
    fields: [
      { id: 'choice-radio', name: 'Radio (escolha única)', description: 'Escolha uma opção', icon: CircleDot, type: 'radio', options: [{value: 'opt1', label: 'Opção 1'}, {value: 'opt2', label: 'Opção 2'}] },
      { id: 'choice-checkbox', name: 'Checkbox (múltipla escolha)', description: 'Marque todas as opções que quiser', icon: CheckSquare, type: 'checkbox', options: [{value: 'opt1', label: 'Opção 1'}, {value: 'opt2', label: 'Opção 2'}] },
      { id: 'choice-select', name: 'Select dropdown', description: 'Selecione uma opção da lista', icon: ChevronDown, type: 'select', options: [{value: 'opt1', label: 'Opção 1'}, {value: 'opt2', label: 'Opção 2'}] },
      { id: 'choice-rating', name: 'Avaliação', description: 'Dê uma nota ou avaliação', icon: Star, type: 'rating', max: 5 },
      { id: 'choice-slider', name: 'Slider', description: 'Arraste para escolher o valor desejado', icon: SlidersHorizontal, type: 'slider', min: 0, max: 100, step: 1 },
    ]
  },
  {
    name: '📅 Campos de Tempo',
    fields: [
      { id: 'time-date', name: 'Data', description: 'Escolha uma data', icon: Calendar, type: 'date' },
      { id: 'time-hour', name: 'Hora', description: 'Escolha um horário', icon: Clock, type: 'time' },
      { id: 'time-datetime', name: 'Data e hora combinadas', description: 'Escolha data e hora juntos', icon: Calendar, type: 'datetime-local' },
      { id: 'time-duration', name: 'Duração', description: 'Informe um intervalo de tempo', icon: Timer, type: 'unsupported' },
    ]
  },
  {
    name: '✍️ Interação Visual',
    fields: [
      { id: 'visual-signature', name: 'Assinatura', description: 'Assine com o dedo ou mouse', icon: Signature, type: 'unsupported' },
      { id: 'visual-color', name: 'Cor', description: 'Escolha uma cor', icon: Palette, type: 'color' },
    ]
  }
];

const automaticCaptureFields = [
    { id: 'auto-ip', name: 'IP do visitante', description: 'Capturado automaticamente', icon: Fingerprint },
    { id: 'auto-referrer', name: 'Referrer', description: 'URL da página anterior (capturado automaticamente)', icon: Route },
    { id: 'auto-origin', name: 'Página de origem', description: 'URL atual onde está o formulário', icon: Target },
    { id: 'auto-browser', name: 'Navegador e sistema operacional', description: 'Detectado automaticamente', icon: Scan },
    { id: 'auto-useragent', name: 'User Agent', description: 'Dispositivo e navegador (capturado automaticamente)', icon: UserRound },
    { id: 'auto-timeonpage', name: 'Tempo na página', description: 'Calculado automaticamente', icon: Timer },
    { id: 'auto-sessionid', name: 'ID de sessão', description: 'Gerado automaticamente', icon: Hash },
    { id: 'auto-visitor-type', name: 'Visitante novo ou recorrente', description: 'Detectado automaticamente', icon: UserCheck },
];

const internalControlFields = [
    { id: 'internal-hidden', name: 'Campo oculto', description: 'Usado internamente, invisível ao usuário', icon: Shield },
    { id: 'internal-honeypot', name: 'Campo anti-spam (honeypot)', description: 'Campo oculto para proteger contra robôs', icon: ShieldAlert },
    { id: 'internal-campaign', name: 'Chave de campanha ou tag', description: 'Código de rastreio interno', icon: Hash },
    { id: 'internal-formid', name: 'ID do formulário', description: 'Identificador do formulário', icon: FileText },
];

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
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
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
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>{field.description}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
};

const FormFieldComponent = ({ field, styles }) => {
    const [sliderValue, setSliderValue] = useState(field.min || 0);

    const commonProps = {
        id: field.id,
        placeholder: field.description,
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
                        <SelectValue placeholder={field.description} />
                    </SelectTrigger>
                    <SelectContent>
                        {field.options?.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                    </SelectContent>
                </Select>
            );
        case 'checkbox':
            return (
                <div className="space-y-2 pt-2">
                    {field.options?.map(opt => (
                        <div key={opt.value} className="flex items-center space-x-2">
                            <Checkbox id={`${field.id}-${opt.value}`} />
                            <label htmlFor={`${field.id}-${opt.value}`} style={{ color: styles.bodyColor }} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{opt.label}</label>
                        </div>
                    ))}
                </div>
            );
        case 'radio':
            return (
                <RadioGroup className="pt-2">
                     {field.options?.map(opt => (
                        <div key={opt.value} className="flex items-center space-x-2">
                            <RadioGroupItem value={opt.value} id={`${field.id}-${opt.value}`} />
                            <Label htmlFor={`${field.id}-${opt.value}`} style={{ color: styles.bodyColor }}>{opt.label}</Label>
                        </div>
                    ))}
                </RadioGroup>
            );
        case 'rating':
            return <div className="flex items-center gap-1 pt-2">{[...Array(field.max || 5)].map((_, i) => <Star key={i} className="h-6 w-6 text-yellow-400" />)}</div>;
        case 'slider':
            return (
                <div className="pt-2">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm" style={{color: styles.bodyColor}}>{field.description}</span>
                      <span className="text-sm font-bold" style={{color: styles.bodyColor}}>{sliderValue}</span>
                    </div>
                    <Slider 
                        defaultValue={[sliderValue]} 
                        min={field.min || 0} 
                        max={field.max || 100} 
                        step={field.step || 1} 
                        onValueChange={([val]) => setSliderValue(val)}
                    />
                </div>
            );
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

const SortableFormField = ({ field, onRemove, styles, onSelect, isSelected }) => {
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
        <div 
            ref={setNodeRef} 
            style={style} 
            className="relative group mb-4"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(field);
            }}
        >
          <div
              className={cn(
                "p-4 bg-background/20 rounded-lg cursor-pointer transition-all",
                isSelected ? 'ring-2 ring-primary shadow-lg' : 'hover:bg-background/30'
              )}
            >
              <div {...attributes} {...listeners} className="w-full space-y-2 cursor-grab">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={field.id} style={{ fontFamily: styles.bodyFont, color: styles.bodyColor }}>{field.name}</Label>
                  </div>
                  <FormFieldComponent field={field} styles={styles} />
              </div>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 z-10"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemove(field.id)
                }}
            >
                <Trash2 className="h-5 w-5" />
            </Button>
        </div>
    );
};

const FormCard = ({ formPages, currentPageIndex, onRemoveField, styles, content, onPrevPage, onNextPage, onSelectField, selectedField }) => {
    const { setNodeRef, isOver } = useDroppable({
        id: `droppable-form-${currentPageIndex}`,
    });
    
    const formFields = formPages[currentPageIndex]?.fields || [];
    
    const formStyle = {
        backgroundColor: styles.formBgColor,
        fontFamily: styles.bodyFont,
        padding: `${styles.padding}px`,
        borderRadius: `${styles.borderRadius}px`,
        maxWidth: `${styles.maxWidth}%`
    };

    const headerAlignment = {
        'left': 'text-left',
        'center': 'text-center',
        'right': 'text-right'
    }[styles.textAlign] || 'text-center';

    const isFirstPage = currentPageIndex === 0;
    const isLastPage = currentPageIndex === formPages.length - 1;

    return (
        <div ref={setNodeRef} style={formStyle} className={cn("w-full mx-auto transition-all", isOver ? "shadow-lg shadow-primary/20" : "")} onClick={() => onSelectField(null)}>
            <CardHeader className={cn("text-center", headerAlignment)}>
                <CardTitle style={{ fontFamily: styles.titleFont, color: styles.titleColor, fontSize: '2rem' }}>{content.title}</CardTitle>
                <CardDescription style={{ fontFamily: styles.bodyFont, color: styles.descriptionColor }}>
                  {content.description}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {formFields.length === 0 ? (
                    <div className="text-center text-muted-foreground py-12 border-2 border-dashed border-border/50 rounded-lg">
                        <p>Arraste e solte os campos aqui</p>
                    </div>
                ) : (
                    <SortableContext items={formFields.map(f => f.id)} strategy={verticalListSortingStrategy}>
                        <div className="space-y-0">
                            {formFields.map(field => (
                                <SortableFormField 
                                    key={field.id} 
                                    field={field} 
                                    onRemove={onRemoveField} 
                                    styles={styles}
                                    onSelect={onSelectField}
                                    isSelected={selectedField?.id === field.id}
                                />
                            ))}
                        </div>
                    </SortableContext>
                )}
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row items-center gap-2">
                 {!isFirstPage && (
                    <Button type="button" variant="outline" className="h-12 w-full sm:w-auto" onClick={onPrevPage}>
                        Anterior
                    </Button>
                )}
                {!isLastPage ? (
                    <Button type="button" className="w-full h-12" onClick={onNextPage} style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: '9999px' }}>
                        Próximo <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                ) : (
                    <Button type="submit" className="w-full h-12" style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: '9999px' }}>
                        {content.buttonText}
                    </Button>
                )}
            </CardFooter>
        </div>
    );
};


const WebsitePreview = ({ children }) => (
  <div className="w-full h-full overflow-y-auto rounded-lg" style={{ backgroundColor: '#121212' }}>
      <header className="flex justify-between items-center py-3 px-6 sticky top-0 bg-transparent z-10">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
        <div className="text-sm text-white/80">meusiteincrivel.com</div>
        <div className="flex items-center gap-4 text-sm font-medium text-white/80">
          <span>Home</span>
          <span>Sobre</span>
        </div>
      </header>
      <main className="p-4">
        <div>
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

const defaultStyles = {
    formBgColor: '#121212',
    titleColor: '#FFFFFF',
    descriptionColor: '#A0A0A0',
    bodyColor: '#FFFFFF',
    buttonBgColor: '#8B5CF6',
    buttonTextColor: '#FFFFFF',
    inputBgColor: '#1F1F1F',
    inputBorderColor: '#444444',
    titleFont: 'Space Grotesk',
    bodyFont: 'Inter',
    maxWidth: 100,
    padding: 16,
    borderRadius: 12,
    textAlign: 'center' as 'left' | 'center' | 'right',
};

const FieldPropertiesPanel = ({ field, onUpdate }) => {
    if (!field) return null;

    const handleOptionChange = (index, value) => {
        const newOptions = [...(field.options || [])];
        newOptions[index] = { ...newOptions[index], label: value, value: value.toLowerCase().replace(/\s+/g, '-') };
        onUpdate('options', newOptions);
    };

    const addOption = () => {
        const newOptions = [...(field.options || [])];
        const newIndex = newOptions.length + 1;
        newOptions.push({ label: `Nova Opção ${newIndex}`, value: `nova-opcao-${newIndex}` });
        onUpdate('options', newOptions);
    };

    const removeOption = (index) => {
        const newOptions = [...(field.options || [])];
        newOptions.splice(index, 1);
        onUpdate('options', newOptions);
    };
    
    const FieldIcon = field.icon;

    const hasOptions = ['radio', 'checkbox', 'select'].includes(field.type);

    return (
        <div className="p-4 space-y-6" onClick={(e) => e.stopPropagation()}>
             <header className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                <FieldIcon className="h-6 w-6 text-primary" />
                <div>
                    <h2 className="text-lg font-semibold">Editar Campo</h2>
                    <p className="text-sm text-muted-foreground">{field.name}</p>
                </div>
            </header>
            <div className="space-y-4">
                <StyleControl label="Nome do Campo (Label)" icon={PenSquare}>
                    <Input value={field.name} onChange={e => onUpdate('name', e.target.value)} />
                </StyleControl>
                 <StyleControl label="Texto de Ajuda (Placeholder)" icon={MessageSquare}>
                    <Textarea value={field.description} onChange={e => onUpdate('description', e.target.value)} />
                </StyleControl>

                {hasOptions && (
                    <StyleControl label="Opções" icon={ListOrdered}>
                        <div className="space-y-2">
                            {field.options.map((option, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <Input
                                        value={option.label}
                                        onChange={e => handleOptionChange(index, e.target.value)}
                                    />
                                    <Button variant="ghost" size="icon" onClick={() => removeOption(index)} className="text-red-500 hover:text-red-400">
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button variant="outline" size="sm" onClick={addOption}>
                                <Plus className="mr-2 h-4 w-4" /> Adicionar Opção
                            </Button>
                        </div>
                    </StyleControl>
                )}
                 {field.type === 'rating' && (
                    <StyleControl label="Número de Estrelas" icon={Star}>
                         <Input type="number" value={field.max} min={1} max={10} onChange={e => onUpdate('max', parseInt(e.target.value, 10))} />
                    </StyleControl>
                )}
                {field.type === 'slider' && (
                    <StyleControl label="Configuração do Slider" icon={SlidersHorizontal}>
                        <div className="space-y-2">
                            <div>
                                <Label className="text-xs">Mínimo</Label>
                                <Input type="number" value={field.min} onChange={e => onUpdate('min', parseInt(e.target.value, 10))} />
                            </div>
                            <div>
                                <Label className="text-xs">Máximo</Label>
                                <Input type="number" value={field.max} onChange={e => onUpdate('max', parseInt(e.target.value, 10))} />
                            </div>
                             <div>
                                <Label className="text-xs">Passo</Label>
                                <Input type="number" value={field.step} onChange={e => onUpdate('step', parseInt(e.target.value, 10))} />
                            </div>
                        </div>
                    </StyleControl>
                )}
            </div>
        </div>
    );
};


export default function EditorPage() {
  const { isMobile, setOpenMobile } = useSidebar();
  const [isMounted, setIsMounted] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'pc' | 'mobile'>('pc');
  const [editingDevice, setEditingDevice] = useState<'pc' | 'mobile'>('pc');
  const [formPages, setFormPages] = useState<any[]>([ { id: `page-0`, fields: [] } ]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedField, setSelectedField] = useState<any>(null);
  const [fieldSearch, setFieldSearch] = useState('');

  const [styles, setStyles] = useState({
    pc: { ...defaultStyles },
    mobile: { ...defaultStyles, padding: 8, maxWidth: 100 },
  });
  const [content, setContent] = useState({
    title: 'Contato',
    description: 'Preencha os campos abaixo para entrar em contato',
    buttonText: 'Enviar Mensagem',
  });
  const [automaticCaptureSettings, setAutomaticCaptureSettings] = useState(
    automaticCaptureFields.reduce((acc, field) => ({ ...acc, [field.id]: true }), {})
  );
  
  const currentStyles = styles[editingDevice];

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    setIsMounted(true);
    if (isMobile) {
      setOpenMobile(false);
    }
  }, [isMobile, setOpenMobile]);
  
  const updateField = (key, value) => {
      if (!selectedField) return;

      const fieldId = selectedField.id;
      setFormPages(pages => {
          const newPages = cloneDeep(pages);
          const page = newPages[currentPageIndex];
          if (page) {
              const fieldIndex = page.fields.findIndex(f => f.id === fieldId);
              if (fieldIndex !== -1) {
                  page.fields[fieldIndex][key] = value;
                  setSelectedField(prev => ({...prev, [key]: value}));
              }
          }
          return newPages;
      });
  };


  const addPage = () => {
    setFormPages(pages => [...pages, { id: `page-${pages.length}`, fields: [] }]);
    setCurrentPageIndex(formPages.length);
    setSelectedField(null);
  };
  
  const removePage = (indexToRemove: number) => {
    if (formPages.length <= 1) return; 

    setFormPages(pages => pages.filter((_, index) => index !== indexToRemove));

    if (currentPageIndex >= indexToRemove) {
      setCurrentPageIndex(prev => Math.max(0, prev - 1));
    }
    setSelectedField(null);
  };

  const removeField = (fieldId: string) => {
    setFormPages(pages => {
        const newPages = cloneDeep(pages);
        const page = newPages[currentPageIndex];
        if (page) {
            page.fields = page.fields.filter(f => f.id !== fieldId);
        }
        if (selectedField?.id === fieldId) {
            setSelectedField(null);
        }
        return newPages;
    });
  };

  const handleStyleChange = (key, value) => {
    setStyles(prev => ({ 
        ...prev, 
        [editingDevice]: {
            ...prev[editingDevice],
            [key]: value
        } 
    }));
  };
  
  const handleContentChange = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
  };

  const handleAutomaticCaptureChange = (id, checked) => {
    setAutomaticCaptureSettings(prev => ({ ...prev, [id]: checked }));
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;
    
    if (selectedField?.id === active.id) {
       setSelectedField(null);
    }

    const overId = over.id.toString();
    const droppableId = `droppable-form-${currentPageIndex}`;

    // Handle dropping a new field from the sidebar
    if (active.data.current?.isDraggableField) {
        setFormPages(pages => {
            const newPages = cloneDeep(pages);
            const page = newPages[currentPageIndex];
            if (!page) return pages;

            const fieldData = active.data.current.field;
            const newField = { ...fieldData, id: `${fieldData.id}-${Date.now()}-${Math.random()}` };

            const overIsDroppableArea = overId === droppableId;
            const overIsSortableItem = page.fields.some(f => f.id === overId);

            if (overIsDroppableArea) {
                page.fields.push(newField);
            } else if (overIsSortableItem) {
                const overIndex = page.fields.findIndex((f) => f.id === overId);
                if (overIndex !== -1) {
                    page.fields.splice(overIndex, 0, newField);
                }
            }
            return newPages;
        });
        return;
    }
    
    // Handle reordering fields within the current page
    if (active.id !== overId) {
       setFormPages(pages => {
            const newPages = cloneDeep(pages);
            const page = newPages[currentPageIndex];
            if (!page) return pages;
            
            const isReorderingOnCurrentPage = page.fields.some(f => f.id === active.id) && page.fields.some(f => f.id === overId);
            if(!isReorderingOnCurrentPage) return pages;

            const activeIndex = page.fields.findIndex((f) => f.id === active.id);
            const overIndex = page.fields.findIndex((f) => f.id === overId);

            if (activeIndex > -1 && overIndex > -1) {
                page.fields = arrayMove(page.fields, activeIndex, overIndex);
            }
            
            return newPages;
        });
    }
  };

  const filteredFieldGroups = React.useMemo(() => {
    if (!fieldSearch) {
      return initialFieldGroups;
    }
    return initialFieldGroups
      .map(group => {
        const filteredFields = group.fields.filter(field =>
          field.name.toLowerCase().includes(fieldSearch.toLowerCase())
        );
        return { ...group, fields: filteredFields };
      })
      .filter(group => group.fields.length > 0);
  }, [fieldSearch]);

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
            <div className="flex-1 p-4 flex items-center justify-center">
               <div className={cn(
                  "transition-all duration-300 ease-in-out flex-shrink-0 shadow-2xl mx-auto",
                  previewDevice === 'pc'
                      ? 'w-full max-w-7xl h-full'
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
                          <FormCard 
                              formPages={formPages} 
                              currentPageIndex={currentPageIndex} 
                              onRemoveField={removeField} 
                              styles={styles[previewDevice]} 
                              content={content} 
                              onPrevPage={() => setCurrentPageIndex(p => Math.max(0, p - 1))}
                              onNextPage={() => setCurrentPageIndex(p => Math.min(formPages.length - 1, p + 1))}
                              onSelectField={setSelectedField}
                              selectedField={selectedField}
                          />
                      </WebsitePreview>
                   </div>
              </div>
            </div>
        </div>
      )
  }

  if (!isMounted) {
    return null;
  }

  return (
    <DndContext 
        onDragEnd={handleDragEnd}
        sensors={sensors}
    >
    <div className="flex h-screen bg-background">
      <aside className={cn("w-80 border-r border-border/20 flex-col bg-card", isMobile ? "hidden" : "flex")}>
        
          <Tabs defaultValue="fields" className="w-full flex flex-col flex-1">
            <TabsList className="grid w-full grid-cols-3 m-2">
              <TabsTrigger value="fields" onClick={() => setSelectedField(null)}><Columns className="w-4 h-4 mr-2"/> Campos</TabsTrigger>
              <TabsTrigger value="style"><Palette className="w-4 h-4 mr-2"/> Estilo</TabsTrigger>
              <TabsTrigger value="capture" onClick={() => setSelectedField(null)}><MousePointerClick className="w-4 h-4 mr-2"/> Captura</TabsTrigger>
            </TabsList>
            <TabsContent value="fields" className="flex-1 overflow-y-auto">
              <header className="p-4 border-b border-border/20 space-y-4">
                  <h2 className="text-lg font-semibold">Campos Disponíveis</h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Buscar campo..." 
                      className="pl-10" 
                      value={fieldSearch}
                      onChange={(e) => setFieldSearch(e.target.value)}
                    />
                  </div>
              </header>
              <Accordion type="multiple" defaultValue={initialFieldGroups.map(g => g.name)} className="w-full">
                    {filteredFieldGroups.map(group => (
                        <AccordionItem value={group.name} key={group.name} className="border-b-0 px-2">
                            <AccordionTrigger className="px-2 py-3 text-sm font-medium hover:no-underline">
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
                    {filteredFieldGroups.length === 0 && (
                      <p className="text-center text-sm text-muted-foreground p-4">Nenhum campo encontrado.</p>
                    )}
                </Accordion>
            </TabsContent>
            <TabsContent value="capture" className="flex-1 overflow-y-auto p-4 space-y-6">
                  <header className="space-y-1">
                    <h2 className="text-lg font-semibold">Captura Automática</h2>
                    <p className="text-sm text-muted-foreground">Escolha quais dados adicionais devem ser capturados sem que o usuário precise preencher.</p>
                  </header>
                  <div className='space-y-4'>
                      {automaticCaptureFields.map(field => (
                          <div key={field.id} className="flex items-start justify-between gap-4 p-3 rounded-lg bg-muted/50">
                              <div className="flex items-start gap-3">
                                  <field.icon className="h-5 w-5 text-muted-foreground mt-0.5" />
                                  <div className="flex-1">
                                      <Label htmlFor={field.id} className="font-medium">{field.name}</Label>
                                      <p className="text-xs text-muted-foreground">{field.description}</p>
                                  </div>
                              </div>
                              <Switch
                                  id={field.id}
                                  checked={automaticCaptureSettings[field.id]}
                                  onCheckedChange={(checked) => handleAutomaticCaptureChange(field.id, checked)}
                              />
                          </div>
                      ))}
                  </div>
            </TabsContent>
            <TabsContent value="style" className="flex-1 overflow-y-auto">
               {selectedField ? (
                  <FieldPropertiesPanel 
                    field={selectedField}
                    onUpdate={updateField}
                 />
               ) : (
                  <div className="p-4 space-y-6">
                      <div className="flex items-center justify-center p-1 bg-muted rounded-lg">
                        <Button variant={editingDevice === 'pc' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => setEditingDevice('pc')}>
                            <Monitor className="h-5 w-5"/>
                        </Button>
                        <Button variant={editingDevice === 'mobile' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => setEditingDevice('mobile')}>
                            <Smartphone className="h-5 w-5"/>
                        </Button>
                      </div>

                      <StyleControl label="Conteúdo" icon={PenSquare}>
                          <div className="space-y-2">
                            <div>
                                  <Label className="text-xs">Título do Formulário</Label>
                                  <Input type="text" value={content.title} onChange={e => handleContentChange('title', e.target.value)} />
                            </div>
                            <div>
                                  <Label className="text-xs">Descrição</Label>
                                  <Textarea value={content.description} onChange={e => handleContentChange('description', e.target.value)} />
                            </div>
                            <div>
                                  <Label className="text-xs">Texto do Botão</Label>
                                  <Input type="text" value={content.buttonText} onChange={e => handleContentChange('buttonText', e.target.value)} />
                            </div>
                          </div>
                      </StyleControl>
                      <StyleControl label="Alinhamento" icon={AlignCenter}>
                          <div className="flex items-center justify-center p-1 bg-muted rounded-lg">
                              <Button variant={currentStyles.textAlign === 'left' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => handleStyleChange('textAlign', 'left')}>
                                  <AlignLeft className="h-5 w-5"/>
                              </Button>
                              <Button variant={currentStyles.textAlign === 'center' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => handleStyleChange('textAlign', 'center')}>
                                  <AlignCenter className="h-5 w-5"/>
                              </Button>
                              <Button variant={currentStyles.textAlign === 'right' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => handleStyleChange('textAlign', 'right')}>
                                  <AlignRight className="h-5 w-5"/>
                              </Button>
                          </div>
                      </StyleControl>
                      <StyleControl label="Cores" icon={Palette}>
                          <div className="grid grid-cols-2 gap-4">
                              <div><Label className="text-xs">Fundo Form.</Label><Input type="color" value={currentStyles.formBgColor} onChange={e => handleStyleChange('formBgColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Título</Label><Input type="color" value={currentStyles.titleColor} onChange={e => handleStyleChange('titleColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Descrição</Label><Input type="color" value={currentStyles.descriptionColor} onChange={e => handleStyleChange('descriptionColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Texto Corpo</Label><Input type="color" value={currentStyles.bodyColor} onChange={e => handleStyleChange('bodyColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Fundo Botão</Label><Input type="color" value={currentStyles.buttonBgColor} onChange={e => handleStyleChange('buttonBgColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Texto Botão</Label><Input type="color" value={currentStyles.buttonTextColor} onChange={e => handleStyleChange('buttonTextColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Fundo Campo</Label><Input type="color" value={currentStyles.inputBgColor} onChange={e => handleStyleChange('inputBgColor', e.target.value)} /></div>
                              <div><Label className="text-xs">Borda Campo</Label><Input type="color" value={currentStyles.inputBorderColor} onChange={e => handleStyleChange('inputBorderColor', e.target.value)} /></div>
                          </div>
                      </StyleControl>
                      <StyleControl label="Fontes" icon={Type}>
                          <Select value={currentStyles.titleFont} onValueChange={value => handleStyleChange('titleFont', value)}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="Inter">Inter</SelectItem>
                                  <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                                  <SelectItem value="Poppins">Poppins</SelectItem>
                                  <SelectItem value="Lato">Lato</SelectItem>
                                  <SelectItem value="Lora">Lora</SelectItem>
                                  <SelectItem value="Roboto Mono">Roboto Mono</SelectItem>
                                  <SelectItem value="Playfair Display">Playfair Display</SelectItem>
                                  <SelectItem value="Montserrat">Montserrat</SelectItem>
                                  <SelectItem value="Oswald">Oswald</SelectItem>
                                  <SelectItem value="Raleway">Raleway</SelectItem>
                                  <SelectItem value="Nunito">Nunito</SelectItem>
                                  <SelectItem value="Merriweather">Merriweather</SelectItem>
                                  <SelectItem value="Open Sans">Open Sans</SelectItem>
                                  <SelectItem value="Source Code Pro">Source Code Pro</SelectItem>
                                  <SelectItem value="Ubuntu">Ubuntu</SelectItem>
                                  <SelectItem value="PT Sans">PT Sans</SelectItem>
                                  <SelectItem value="Noto Sans">Noto Sans</SelectItem>
                                  <SelectItem value="Work Sans">Work Sans</SelectItem>
                                  <SelectItem value="Bebas Neue">Bebas Neue</SelectItem>
                                  <SelectItem value="Arimo">Arimo</SelectItem>
                                  <SelectItem value="Crimson Text">Crimson Text</SelectItem>
                                  <SelectItem value="Dancing Script">Dancing Script</SelectItem>
                                  <SelectItem value="system-ui">System UI</SelectItem>
                              </SelectContent>
                          </Select>
                          <Select value={currentStyles.bodyFont} onValueChange={value => handleStyleChange('bodyFont', value)}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="Inter">Inter</SelectItem>
                                  <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                                  <SelectItem value="Poppins">Poppins</SelectItem>
                                  <SelectItem value="Lato">Lato</SelectItem>
                                  <SelectItem value="Lora">Lora</SelectItem>
                                  <SelectItem value="Roboto Mono">Roboto Mono</SelectItem>
                                  <SelectItem value="Playfair Display">Playfair Display</SelectItem>
                                  <SelectItem value="Montserrat">Montserrat</SelectItem>
                                  <SelectItem value="Oswald">Oswald</SelectItem>
                                  <SelectItem value="Raleway">Raleway</SelectItem>
                                  <SelectItem value="Nunito">Nunito</SelectItem>
                                  <SelectItem value="Merriweather">Merriweather</SelectItem>
                                  <SelectItem value="Open Sans">Open Sans</SelectItem>
                                  <SelectItem value="Source Code Pro">Source Code Pro</SelectItem>
                                  <SelectItem value="Ubuntu">Ubuntu</SelectItem>
                                  <SelectItem value="PT Sans">PT Sans</SelectItem>
                                  <SelectItem value="Noto Sans">Noto Sans</SelectItem>
                                  <SelectItem value="Work Sans">Work Sans</SelectItem>
                                  <SelectItem value="Bebas Neue">Bebas Neue</SelectItem>
                                  <SelectItem value="Arimo">Arimo</SelectItem>
                                  <SelectItem value="Crimson Text">Crimson Text</SelectItem>
                                  <SelectItem value="Dancing Script">Dancing Script</SelectItem>
                                  <SelectItem value="system-ui">System UI</SelectItem>
                              </SelectContent>
                          </Select>
                      </StyleControl>
                      <StyleControl label="Tamanho" icon={Maximize}>
                          <div className="space-y-1">
                              <div className="flex justify-between items-center text-xs">
                                <Label>Largura Máx.</Label>
                                <span>{currentStyles.maxWidth}%</span>
                              </div>
                              <Slider value={[currentStyles.maxWidth]} onValueChange={([val]) => handleStyleChange('maxWidth', val)} max={100} min={30} step={1} />
                          </div>
                          <div className="space-y-1">
                              <div className="flex justify-between items-center text-xs">
                                <Label>Bordas</Label>
                                <span>{currentStyles.borderRadius}px</span>
                              </div>
                              <Slider value={[currentStyles.borderRadius]} onValueChange={([val]) => handleStyleChange('borderRadius', val)} max={32} min={0} step={1} />
                          </div>
                      </StyleControl>
                      <StyleControl label="Espaçamento" icon={LayoutPanelLeft}>
                          <div className="space-y-1">
                              <div className="flex justify-between items-center text-xs">
                                <Label>Padding Interno</Label>
                                <span>{currentStyles.padding}px</span>
                              </div>
                              <Slider value={[currentStyles.padding]} onValueChange={([val]) => handleStyleChange('padding', val)} max={64} min={0} step={1} />
                          </div>
                      </StyleControl>
                  </div>
                )}
            </TabsContent>
          </Tabs>
      </aside>

      <main className="flex-1 flex flex-col" onClick={() => selectedField && setSelectedField(null)}>
        <header className="flex items-center justify-between p-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-4">
             <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-lg sm:text-xl font-bold font-headline">Editor: Formulário Principal</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">Adicione e configure os campos abaixo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsPreview(true)}>
                <Eye className="mr-2 h-4 w-4" /> Visualizar
            </Button>
            <Button variant="default" size="sm" asChild>
              <Link href="/dashboard/embed">
                <Save className="mr-2 h-4 w-4" /> Salvar
              </Link>
            </Button>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-8 overflow-y-auto bg-muted/20" onClick={(e) => e.stopPropagation()}>
             <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-2">
                {formPages.map((page, index) => (
                    <div key={page.id} className="relative group">
                        <Button 
                            variant={index === currentPageIndex ? 'secondary' : 'ghost'}
                            onClick={() => {
                                setCurrentPageIndex(index);
                                setSelectedField(null);
                            }}
                            className={cn("flex-shrink-0", formPages.length > 1 ? "pr-8" : "")}
                        >
                            Etapa {index + 1} de {formPages.length}
                        </Button>
                        {formPages.length > 1 && (
                            <Button 
                                variant="ghost" 
                                size="icon"
                                className="absolute top-1/2 -translate-y-1/2 right-0 h-6 w-6 text-muted-foreground hover:text-red-500 opacity-50 group-hover:opacity-100"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removePage(index);
                                }}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                ))}
                <Button variant="outline" size="icon" onClick={addPage} className="flex-shrink-0">
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <FormCard 
                formPages={formPages} 
                currentPageIndex={currentPageIndex}
                onRemoveField={removeField} 
                styles={styles.pc} 
                content={content} 
                onPrevPage={() => setCurrentPageIndex(p => Math.max(0, p - 1))}
                onNextPage={() => setCurrentPageIndex(p => Math.min(formPages.length - 1, p + 1))}
                onSelectField={setSelectedField}
                selectedField={selectedField}
            />
        </div>
      </main>
    </div>
    </DndContext>
  );
}
