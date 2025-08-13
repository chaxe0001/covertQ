
'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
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
  ArrowDown,
  Square,
  MapPin,
  GripVertical,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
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
import 'reactflow/dist/style.css';
import { Badge } from '@/components/ui/badge';

const initialFieldGroups = [
  {
    name: '👤 Informações Pessoais',
    fields: [
      { id: 'personal-name', name: 'Nome completo', description: 'Nome completo', icon: User, type: 'text' },
      { id: 'personal-email', name: 'Email', description: 'Email', icon: Mail, type: 'email' },
      { id: 'personal-phone', name: 'Telefone', description: 'Número de telefone', icon: Phone, type: 'tel' },
      { id: 'personal-address', name: 'Endereço', description: 'Endereço', icon: MapPin, type: 'text' },
      { id: 'personal-id', name: 'CPF / CNPJ', description: 'CPF ou CNPJ', icon: Fingerprint, type: 'text' },
      { id: 'personal-job', name: 'Cargo / profissão', description: 'Profissão ou cargo atual', icon: Briefcase, type: 'text' },
    ]
  },
  {
    name: '📝 Campos de Texto',
    fields: [
      { id: 'text-long', name: 'Mensagem longa', description: 'Mensagem longa', icon: MessageSquare, type: 'textarea' },
      { id: 'text-short', name: 'Texto curto personalizado', description: 'Texto curto', icon: CaseSensitive, type: 'text' },
      { id: 'text-number', name: 'Número', description: 'Número', icon: ListOrdered, type: 'number' },
    ]
  },
  {
    name: '📂 Uploads e Mídia',
    fields: [
      { id: 'media-file', name: 'Upload de arquivos', description: 'Anexe um arquivo', icon: Paperclip, type: 'file' },
      { id: 'media-image', name: 'Imagem', description: 'Envie uma imagem', icon: ImageIcon, type: 'file', accept: 'image/*' },
      { id: 'media-audio', name: 'Gravação de áudio', description: 'Grave um áudio', icon: Mic, type: 'unsupported' },
      { id: 'media-video', name: 'Gravação de vídeo', description: 'Grave ou envie um vídeo', icon: VideoIcon, type: 'unsupported' },
      { id: 'media-link', name: 'Link (URL externa)', description: 'Cole um link', icon: LinkIcon, type: 'url' },
    ]
  },
  {
    name: '🎛️ Escolhas e Interações',
    fields: [
      { id: 'choice-radio', name: 'Radio (escolha única)', description: 'Escolha uma opção', icon: CircleDot, type: 'radio', options: [{value: 'opt1', label: 'Opção 1'}, {value: 'opt2', label: 'Opção 2'}] },
      { id: 'choice-checkbox', name: 'Checkbox (múltipla escolha)', description: 'Marque as opções', icon: CheckSquare, type: 'checkbox', options: [{value: 'opt1', label: 'Opção 1'}, {value: 'opt2', label: 'Opção 2'}] },
      { id: 'choice-select', name: 'Select dropdown', description: 'Selecione uma opção', icon: ChevronDown, type: 'select', options: [{value: 'opt1', label: 'Opção 1'}, {value: 'opt2', label: 'Opção 2'}] },
      { id: 'choice-rating', name: 'Avaliação', description: 'Dê uma avaliação', icon: Star, type: 'rating', max: 5 },
      { id: 'choice-slider', name: 'Slider', description: 'Arraste para escolher um valor', icon: SlidersHorizontal, type: 'slider', min: 0, max: 100, step: 1 },
    ]
  },
  {
    name: '📅 Campos de Tempo',
    fields: [
      { id: 'time-date', name: 'Data', description: 'Escolha uma data', icon: Calendar, type: 'date' },
      { id: 'time-hour', name: 'Hora', description: 'Escolha um horário', icon: Clock, type: 'time' },
      { id: 'time-datetime', name: 'Data e hora combinadas', description: 'Escolha data e hora', icon: Calendar, type: 'datetime-local' },
    ]
  },
  {
    name: '✍️ Interação Visual',
    fields: [
      { id: 'visual-signature', name: 'Assinatura', description: 'Assine aqui', icon: Signature, type: 'unsupported' },
      { id: 'visual-color', name: 'Cor', description: 'Escolha uma cor', icon: Palette, type: 'color' },
    ]
  },
  {
    name: '🕵️ Captura Automática',
    fields: [
        { id: 'auto-referrer', name: 'Referrer', description: 'URL anterior (automático)', icon: Route, type: 'unsupported' },
        { id: 'auto-origin', name: 'Página de origem', description: 'URL atual (automático)', icon: Target, type: 'unsupported' },
        { id: 'auto-browser', name: 'Navegador e SO', description: 'Detectado automaticamente', icon: Scan, type: 'unsupported' },
        { id: 'auto-useragent', name: 'User Agent', description: 'Dispositivo (automático)', icon: UserRound, type: 'unsupported' },
        { id: 'auto-timeonpage', name: 'Tempo na página', description: 'Calculado automaticamente', icon: Timer, type: 'unsupported' },
        { id: 'time-duration', name: 'Duração', description: 'Intervalo de tempo', icon: Timer, type: 'unsupported' },
        { id: 'auto-sessionid', name: 'ID de sessão', description: 'Gerado automaticamente', icon: Hash, type: 'unsupported' },
        { id: 'auto-visitor-type', name: 'Visitante novo/recorrente', description: 'Detectado automaticamente', icon: UserCheck, type: 'unsupported' },
    ]
  }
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
    const [sliderValue, setSliderValue] = useState(field.defaultValue || field.min || 0);
    const FieldIcon = field.icon;

    const commonInputClass = "w-full pl-10 pr-4 py-2 bg-transparent border-none focus:ring-0 focus:outline-none";

    const containerStyle = {
        backgroundColor: styles.inputBgColor,
        borderColor: styles.inputBorderColor,
        color: styles.bodyColor,
        borderWidth: `${styles.inputBorderWidth}px`,
        borderRadius: `${styles.borderRadius}px`
    };

    const simpleInputTypes = ['text', 'email', 'tel', 'number', 'url', 'date', 'time', 'datetime-local', 'color'];

    if (simpleInputTypes.includes(field.type)) {
        return (
            <div className="relative flex items-center w-full" style={containerStyle}>
                <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    type={field.type} 
                    placeholder={field.description}
                    className={commonInputClass}
                    style={{color: styles.bodyColor}}
                />
            </div>
        );
    }
    
    switch (field.type) {
        case 'textarea':
             return (
                <div className="relative flex items-start w-full" style={containerStyle}>
                    <FieldIcon className="absolute left-3 top-4 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Textarea 
                        placeholder={field.description} 
                        className={cn(commonInputClass, "pt-3")} 
                        style={{color: styles.bodyColor}}
                    />
                </div>
            );
        case 'select':
            return (
                 <div className="relative flex items-center w-full" style={containerStyle}>
                    <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Select>
                        <SelectTrigger className={cn(commonInputClass, 'h-auto')}>
                            <SelectValue placeholder={field.description} />
                        </SelectTrigger>
                        <SelectContent>
                            {field.options?.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                 </div>
            );
        case 'checkbox':
            return (
                <div className="space-y-3 pt-2">
                    {field.options?.map(opt => (
                        <div key={opt.value} className="flex items-center space-x-3 p-3 rounded-md" style={{backgroundColor: styles.inputBgColor}}>
                            <Checkbox id={`${field.id}-${opt.value}`} />
                            <label htmlFor={`${field.id}-${opt.value}`} style={{ color: styles.bodyColor }} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{opt.label}</label>
                        </div>
                    ))}
                </div>
            );
        case 'radio':
            return (
                <RadioGroup className="space-y-3 pt-2">
                     {field.options?.map(opt => (
                        <div key={opt.value} className="flex items-center space-x-3 p-3 rounded-md" style={{backgroundColor: styles.inputBgColor}}>
                            <RadioGroupItem value={opt.value} id={`${field.id}-${opt.value}`} />
                            <Label htmlFor={`${field.id}-${opt.value}`} style={{ color: styles.bodyColor }}>{opt.label}</Label>
                        </div>
                    ))}
                </RadioGroup>
            );
        case 'rating':
            return <div className="flex items-center justify-center gap-2 pt-2">{[...Array(field.max || 5)].map((_, i) => <Star key={i} className="h-8 w-8 text-yellow-400 cursor-pointer" />)}</div>;
        case 'slider':
            return (
                <div className="pt-2" style={containerStyle}>
                    <div className="p-4">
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
            return (
                <div className="relative flex items-center w-full" style={containerStyle}>
                    <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        type={field.type} 
                        placeholder={field.description}
                        accept={field.accept}
                        className={commonInputClass}
                        style={{color: styles.bodyColor}}
                    />
                </div>
            );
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
              onSelect(field.id);
            }}
        >
          <div
              className={cn(
                "p-2 bg-transparent rounded-lg cursor-pointer transition-all",
                isSelected ? 'ring-2 ring-primary' : 'hover:bg-background/10'
              )}
            >
              <div {...attributes} {...listeners} className="w-full space-y-2 cursor-grab">
                  <FormFieldComponent field={field} styles={styles} />
              </div>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="absolute -top-2 -right-2 h-7 w-7 opacity-0 group-hover:opacity-100 bg-destructive/80 hover:bg-destructive text-destructive-foreground rounded-full z-10"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemove(field.id)
                }}
            >
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
    );
};

const FormCard = ({
    nodeId,
    formPages,
    currentPageIndex,
    styles,
    content,
    selectedFieldId,
    onPageIndexChange,
    onFieldChange,
    onSelectField,
    isLast,
    stepNumber,
}) => {
    const { setNodeRef, isOver } = useDroppable({
        id: `droppable-node-${nodeId}-page-${currentPageIndex}`,
    });
    
    const sensors = useSensors(useSensor(PointerSensor));

    if (!formPages || !styles || !content) {
        return <div className="p-4">Carregando...</div>; 
    }
    
    const pageData = formPages[currentPageIndex];
    if (!pageData) return <div className="p-4">Página não encontrada</div>;

    const formFields = pageData.fields || [];

    const handleRemoveField = (fieldId: string) => {
        const newFields = formFields.filter(f => f.id !== fieldId);
        onFieldChange(newFields);
    };

    const handleSortEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = formFields.findIndex(f => f.id === active.id);
            const newIndex = formFields.findIndex(f => f.id === over.id);
            onFieldChange(arrayMove(formFields, oldIndex, newIndex));
        }
    };
    
    const formStyle = {
        backgroundColor: styles.formBgColor,
        fontFamily: styles.bodyFont,
        padding: `${styles.padding}px`,
        borderRadius: `${styles.borderRadius}px`,
        maxWidth: '100%' 
    };

    const headerAlignment = {
        'left': 'text-left',
        'center': 'text-center',
        'right': 'text-right'
    }[styles.textAlign] || 'text-center';


    return (
        <div style={formStyle} className={cn("w-full mx-auto transition-all relative")} onClick={() => onSelectField(null)}>
            {stepNumber > 0 && (
                <Badge variant="secondary" className="absolute -top-3 left-1/2 -translate-x-1/2 text-sm">
                    Passo {stepNumber}
                </Badge>
            )}
            <CardHeader className={cn("text-center pt-8 pb-8", headerAlignment)}>
                <CardTitle style={{ fontFamily: styles.titleFont, color: styles.titleColor, fontSize: `${styles.titleSize}px`, fontWeight: 'bold' }}>{content.title.toUpperCase()}</CardTitle>
                <CardDescription style={{ fontFamily: styles.bodyFont, color: styles.descriptionColor, fontSize: `${styles.descriptionSize}px` }}>
                  {content.description}
                </CardDescription>
            </CardHeader>
            <CardContent ref={setNodeRef} className={cn("space-y-2 min-h-48", isOver ? "shadow-inner shadow-primary/20 bg-primary/5 rounded-lg" : "")}>
                {formFields.length === 0 ? (
                    <div className="text-center text-muted-foreground py-12 border-2 border-dashed border-border/50 rounded-lg">
                        <p>Arraste e solte os campos aqui</p>
                    </div>
                ) : (
                    <DndContext sensors={sensors} onDragEnd={handleSortEnd} collisionDetection={closestCenter}>
                        <SortableContext items={formFields.map(f => f.id)} strategy={verticalListSortingStrategy}>
                            <div className="space-y-2">
                                {formFields.map(field => (
                                    <SortableFormField 
                                        key={field.id} 
                                        field={field} 
                                        onRemove={handleRemoveField} 
                                        styles={styles}
                                        onSelect={onSelectField}
                                        isSelected={selectedFieldId === field.id}
                                    />
                                ))}
                            </div>
                        </SortableContext>
                    </DndContext>
                )}
            </CardContent>
            {isLast && (
              <CardFooter className="flex flex-col sm:flex-row items-center gap-2 pt-4">
                <Button type="submit" className="w-full h-12 text-lg" style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: '9999px' }}>
                    {content.buttonText}
                </Button>
              </CardFooter>
            )}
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
    inputBorderWidth: 1,
    titleFont: 'Space Grotesk',
    bodyFont: 'Inter',
    titleSize: 32,
    descriptionSize: 16,
    labelSize: 14,
    maxWidth: 100,
    padding: 24,
    borderRadius: 12,
    textAlign: 'center' as 'left' | 'center' | 'right',
};

const defaultContent = {
    title: 'TITULO',
    description: 'Preencha os dados corretamente',
    buttonText: 'Enviar Mensagem',
};

const createNewNodeData = (title: string = 'Nova Etapa') => ({
    formPages: [{ id: `page-${Date.now()}`, fields: [] }],
    currentPageIndex: 0,
    styles: { ...defaultStyles },
    content: { ...defaultContent, title },
    selectedFieldId: null,
});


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
                <StyleControl label="Nome do Campo (Uso Interno)" icon={PenSquare}>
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


const EditorPage = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'pc' | 'mobile'>('pc');
  const [editingDevice, setEditingDevice] = useState<'pc' | 'mobile'>('pc');

  const [nodes, setNodes] = useState([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const [fieldSearch, setFieldSearch] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );
  
  const dndContextId = useMemo(() => `dnd-context-${Date.now()}`, []);

  useEffect(() => {
    if (nodes.length === 0) {
        const initialNodeId = 'node-1';
        setNodes([{
            id: initialNodeId,
            type: 'form',
            position: { x: 100, y: 50 },
            ...createNewNodeData('Etapa Inicial'),
        }]);
        setSelectedNodeId(initialNodeId);
    }
  }, [nodes.length, setNodes]);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const updateNodeData = useCallback((nodeId: string, newData: any) => {
    setNodes(nds => nds.map(n => n.id === nodeId ? { ...n, ...newData } : n));
  }, [setNodes]);
  
  const updateNodeFieldData = useCallback((nodeId, fieldId, key, value) => {
    setNodes(nds =>
        nds.map(node => {
            if (node.id === nodeId) {
                const newFormPages = cloneDeep(node.formPages);
                const page = newFormPages[node.currentPageIndex];
                if (page) {
                    const fieldIndex = page.fields.findIndex(f => f.id === fieldId);
                    if (fieldIndex !== -1) {
                        page.fields[fieldIndex][key] = value;
                        return { ...node, formPages: newFormPages };
                    }
                }
            }
            return node;
        })
    );
  }, [setNodes]);

 const handleFieldDrop = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || !active.data.current?.isDraggableField) return;

    const droppableId = over.id.toString();
    const match = droppableId.match(/droppable-node-(.*?)-page-(.*)/);
    
    if (!match) return;

    const [, nodeId, pageIndexStr] = match;
    const pageIndex = parseInt(pageIndexStr, 10);

    setNodes((currentNodes) =>
      currentNodes.map((node) => {
        if (node.id === nodeId && node.currentPageIndex === pageIndex) {
          const newFormPages = cloneDeep(node.formPages);
          const currentPage = newFormPages[pageIndex];

          const fieldData = active.data.current.field;
          const newField = { ...fieldData, id: `${fieldData.id}-${Date.now()}` };

          if (!currentPage.fields) currentPage.fields = [];
          currentPage.fields.push(newField);

          return {
            ...node,
            formPages: newFormPages,
            selectedFieldId: newField.id,
          };
        }
        return node;
      })
    );
  };


  const addFormNode = () => {
    const newNodeId = `node-${nodes.length + 1}`;
    const newNode = {
      id: newNodeId,
      ...createNewNodeData(`Etapa ${nodes.length + 1}`),
    };
    setNodes((nds) => nds.concat(newNode));
  };
  
  const deleteNode = (nodeId: string) => {
    setNodes(nds => nds.filter(n => n.id !== nodeId));
    if(selectedNodeId === nodeId) {
      setSelectedNodeId(nodes.length > 1 ? nodes.find(n => n.id !== nodeId).id : null);
    }
  };

  const onSelectField = (nodeId, fieldId) => {
      updateNodeData(nodeId, { selectedFieldId: fieldId });
      setSelectedNodeId(nodeId);
  };

  const onPageIndexChange = (nodeId, index) => {
      updateNodeData(nodeId, { currentPageIndex: index });
  };

  const onFieldChange = (nodeId, newFields) => {
      setNodes(currentNodes => currentNodes.map(currentNode => {
          if (currentNode.id === nodeId) {
              const newFormPages = cloneDeep(currentNode.formPages);
              if (!newFormPages[currentNode.currentPageIndex]) {
                  newFormPages[currentNode.currentPageIndex] = { id: `page-${Date.now()}`, fields: [] };
              }
              newFormPages[currentNode.currentPageIndex].fields = newFields;
              return { ...currentNode, formPages: newFormPages };
          }
          return currentNode;
      }));
  };
  
  const handleStepSortEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
        setNodes((items) => {
            const oldIndex = items.findIndex(item => item.id === active.id);
            const newIndex = items.findIndex(item => item.id === over.id);
            return arrayMove(items, oldIndex, newIndex);
        });
    }
  };

  const selectedNode = useMemo(() => nodes.find(n => n.id === selectedNodeId), [nodes, selectedNodeId]);
  
  const selectedField = useMemo(() => {
    if (!selectedNode || selectedNode.selectedFieldId === null) return null;
    const page = selectedNode.formPages[selectedNode.currentPageIndex];
    return page?.fields.find(f => f.id === selectedNode.selectedFieldId);
  }, [selectedNode]);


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

  const handleNodeDataChange = (key: string, value: any) => {
    if (!selectedNode) return;
    const newContent = { ...selectedNode.content, [key]: value };
    updateNodeData(selectedNode.id, { content: newContent });
  };

  const handleStyleChange = (key: string, value: any) => {
    if (!selectedNode) return;
    const newStyles = { ...selectedNode.styles, [key]: value };
    updateNodeData(selectedNode.id, { styles: newStyles });
  };
  
  const currentStyles = selectedNode ? selectedNode.styles : defaultStyles;
  const content = selectedNode ? selectedNode.content : defaultContent;
  
  const nodeToPreview = selectedNode || nodes[0];
  
  if (!isMounted) {
    return null;
  }

  return (
    <DndContext 
        id={dndContextId}
        onDragEnd={handleFieldDrop}
        sensors={sensors}
    >
      <div className="h-screen flex flex-col">
        <div className="flex flex-1 min-h-0">
          <aside className="w-80 border-r border-border/20 flex flex-col bg-card">
              <Tabs defaultValue="fields" className="w-full flex flex-col flex-1 min-h-0">
                <TabsList className="grid w-full grid-cols-2 m-2">
                  <TabsTrigger value="fields"><Columns className="w-4 h-4 mr-2"/> Campos</TabsTrigger>
                  <TabsTrigger value="style"><Palette className="w-4 h-4 mr-2"/> Estilo</TabsTrigger>
                </TabsList>

                <TabsContent value="fields" className="flex flex-col flex-1 min-h-0 data-[state=inactive]:hidden">
                    <div className="p-4 border-b border-border/20 space-y-4 shrink-0">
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
                    </div>
                    <div className="flex-1 overflow-y-auto min-h-0 p-2">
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
                    </div>
                </TabsContent>
                
                <TabsContent value="style" className="flex flex-col flex-1 min-h-0 data-[state=inactive]:hidden">
                  <div className="flex-1 overflow-y-auto min-h-0">
                    {!selectedNodeId && <div className="p-4 text-center text-muted-foreground">Selecione uma etapa para editar.</div>}
                    {selectedNodeId && selectedField ? (
                        <FieldPropertiesPanel 
                          field={selectedField}
                          onUpdate={(key, value) => updateNodeFieldData(selectedNode.id, selectedField.id, key, value)}
                      />
                    ) : selectedNodeId && selectedNode && (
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
                                        <Input type="text" value={content.title} onChange={e => handleNodeDataChange('title', e.target.value)} />
                                  </div>
                                  <div>
                                        <Label className="text-xs">Descrição</Label>
                                        <Textarea value={content.description} onChange={e => handleNodeDataChange('description', e.target.value)} />
                                  </div>
                                  <div>
                                        <Label className="text-xs">Texto do Botão</Label>
                                        <Input type="text" value={content.buttonText} onChange={e => handleNodeDataChange('buttonText', e.target.value)} />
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
                             <StyleControl label="Tamanhos de Texto" icon={CaseSensitive}>
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-center text-xs">
                                        <Label>Tamanho do Título</Label>
                                        <span>{currentStyles.titleSize}px</span>
                                    </div>
                                    <Slider value={[currentStyles.titleSize]} onValueChange={([val]) => handleStyleChange('titleSize', val)} max={64} min={12} step={1} />
                                  </div>
                                  <div className="space-y-2">
                                      <div className="flex justify-between items-center text-xs">
                                        <Label>Tamanho da Descrição</Label>
                                        <span>{currentStyles.descriptionSize}px</span>
                                      </div>
                                      <Slider value={[currentStyles.descriptionSize]} onValueChange={([val]) => handleStyleChange('descriptionSize', val)} max={24} min={10} step={1} />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-center text-xs">
                                        <Label>Tamanho do Rótulo</Label>
                                        <span>{currentStyles.labelSize}px</span>
                                    </div>
                                    <Slider value={[currentStyles.labelSize]} onValueChange={([val]) => handleStyleChange('labelSize', val)} max={20} min={10} step={1} />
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
                                    </SelectContent>
                                </Select>
                                <Select value={currentStyles.bodyFont} onValueChange={value => handleStyleChange('bodyFont', value)}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Inter">Inter</SelectItem>
                                        <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                                        <SelectItem value="Poppins">Poppins</SelectItem>
                                    </SelectContent>
                                </Select>
                            </StyleControl>
                            <StyleControl label="Espaçamento e Bordas" icon={LayoutPanelLeft}>
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-center text-xs">
                                        <Label>Padding</Label>
                                        <span>{currentStyles.padding}px</span>
                                    </div>
                                    <Slider value={[currentStyles.padding]} onValueChange={([val]) => handleStyleChange('padding', val)} max={64} min={0} step={1} />
                                  </div>
                                  <div className="space-y-2">
                                      <div className="flex justify-between items-center text-xs">
                                        <Label>Raio da Borda</Label>
                                        <span>{currentStyles.borderRadius}px</span>
                                      </div>
                                      <Slider value={[currentStyles.borderRadius]} onValueChange={([val]) => handleStyleChange('borderRadius', val)} max={32} min={0} step={1} />
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-center text-xs">
                                        <Label>Largura da Borda do Campo</Label>
                                        <span>{currentStyles.inputBorderWidth}px</span>
                                    </div>
                                    <Slider value={[currentStyles.inputBorderWidth]} onValueChange={([val]) => handleStyleChange('inputBorderWidth', val)} max={4} min={0} step={1} />
                                  </div>
                            </StyleControl>
                        </div>
                      )}
                  </div>
                </TabsContent>
              </Tabs>
          </aside>

          <main className="flex-1 flex flex-col min-h-0 bg-muted/30" onClick={() => selectedNodeId && onSelectField(selectedNodeId, null)}>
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
                <Button variant="outline" size="sm" onClick={addFormNode}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Nova Etapa
                </Button>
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

            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className={cn('mx-auto space-y-8', editingDevice === 'pc' ? 'max-w-xl' : 'max-w-sm')}>
                 <DndContext sensors={sensors} onDragEnd={handleStepSortEnd} collisionDetection={closestCenter}>
                    <SortableContext items={nodes.map(n => n.id)} strategy={verticalListSortingStrategy}>
                        {nodes.map((node, index) => {
                            const SortableStep = ({...props}) => {
                                 const { attributes, listeners, setNodeRef: setSortableNodeRef, transform, transition } = useSortable({ id: node.id });
                                 const style = { transform: CSS.Transform.toString(transform), transition };
                                 return (
                                    <div ref={setSortableNodeRef} style={style} className="relative group">
                                         <div {...attributes} {...listeners} className="absolute inset-y-0 left-[-30px] w-8 flex items-center justify-center cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
                                            <GripVertical className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                         <Button
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 rounded-full z-10"
                                            onClick={(e) => { e.stopPropagation(); deleteNode(node.id); }}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                        <FormCard 
                                            {...props}
                                        />
                                    </div>
                                 )
                            }
                            return (
                                <SortableStep
                                    key={node.id}
                                    nodeId={node.id}
                                    formPages={node.formPages}
                                    currentPageIndex={node.currentPageIndex}
                                    styles={node.styles}
                                    content={node.content}
                                    selectedFieldId={node.selectedFieldId}
                                    onSelectField={(fieldId) => onSelectField(node.id, fieldId)}
                                    onPageIndexChange={(i) => onPageIndexChange(node.id, i)}
                                    onFieldChange={(fields) => onFieldChange(node.id, fields)}
                                    stepNumber={index + 1}
                                    isLast={index === nodes.length - 1}
                                />
                            )
                        })}
                    </SortableContext>
                 </DndContext>
                </div>
            </div>
          </main>
        </div>
      </div>


       <Dialog open={isPreview} onOpenChange={setIsPreview}>
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Visualização do Formulário</DialogTitle>
            <DialogDescription>
              Veja como seu formulário se comporta em diferentes tamanhos de tela.
            </DialogDescription>
          </DialogHeader>
          <div className="border-b -mx-6">
            <div className="container mx-auto px-6">
                <Tabs defaultValue="pc" onValueChange={value => setPreviewDevice(value as 'pc' | 'mobile')}>
                <TabsList>
                    <TabsTrigger value="pc"><Monitor className="mr-2 h-4 w-4" /> Desktop</TabsTrigger>
                    <TabsTrigger value="mobile"><Smartphone className="mr-2 h-4 w-4" /> Mobile</TabsTrigger>
                </TabsList>
                </Tabs>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto -m-6 p-6 bg-muted/20">
             <div
              className={cn(
                'mx-auto transition-all duration-300 space-y-4',
                previewDevice === 'pc' ? 'max-w-xl' : 'max-w-sm',
              )}
            >
              {nodes.length > 0 ? (
                nodes.map((node, index) => (
                  <div key={node.id} className="p-4 sm:p-8 first:pt-0 last:pb-0">
                    <FormCard 
                      {...node}
                      stepNumber={index + 1}
                      nodeId={node.id} 
                      isLast={index === nodes.length - 1}
                    />
                    {index < nodes.length - 1 && (
                      <div className="flex justify-center">
                          <ArrowDown className="h-8 w-8 text-muted-foreground my-4" />
                      </div>
                    )}
                  </div>
                ))
              ) : (
                nodeToPreview && (
                   <div className="p-4 sm:p-8">
                      <FormCard 
                        {...nodeToPreview}
                        nodeId={nodeToPreview.id} 
                        isLast={true}
                        stepNumber={1}
                      />
                   </div>
                )
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsPreview(false)}>
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DndContext>
  );
}

export default function EditorPageWrapper() {
  const { isMobile } = useSidebar();
  
  if (isMobile === undefined) {
      return null;
  }
  
  return (
    <div className='h-screen flex flex-col overflow-hidden'>
      {isMobile ? (
        <div className="p-4 text-center">
            <p className="mb-4">O editor de formulários não está disponível em dispositivos móveis.</p>
             <Button asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para o Dashboard
                </Link>
            </Button>
        </div>
      ) : (
        <EditorPage />
      )}
    </div>
  )
}
 
    

    

    

    
