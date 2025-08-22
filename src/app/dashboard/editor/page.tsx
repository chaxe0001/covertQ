
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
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
  PenSquare,
  Trash2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  ArrowDown,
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
  Search,
  MapPin,
  Minus,
  ZoomIn,
  ZoomOut,
  RotateCcw,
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
  DialogClose
} from "@/components/ui/dialog"
import { cn } from '@/lib/utils';
import { DndContext, useDraggable, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors, DragOverlay, useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove, horizontalListSortingStrategy, rectSwappingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { cloneDeep } from 'lodash';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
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
    const { attributes, listeners, setNodeRef } = useDraggable({
        id: `sidebar-${field.id}`,
        data: field,
    });

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        ref={setNodeRef}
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
    
    const baseId = field.id.split('-')[0] + '-' + field.id.split('-')[1];
    const fieldDefinition = initialFieldGroups.flatMap(g => g.fields).find(f => f.id === baseId);
    
    if (!fieldDefinition) {
      return <div>Campo desconhecido</div>;
    }
    
    const FieldIcon = fieldDefinition.icon;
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
            <div className="space-y-2">
                <Label style={{color: styles.bodyColor}}>{field.name}</Label>
                <div className="relative flex items-center w-full" style={containerStyle}>
                    {FieldIcon && <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
                    <Input 
                        type={field.type} 
                        placeholder={field.description}
                        className={commonInputClass}
                        style={{color: styles.bodyColor}}
                    />
                </div>
            </div>
        );
    }
    
    switch (field.type) {
        case 'textarea':
             return (
                <div className="space-y-2">
                    <Label style={{color: styles.bodyColor}}>{field.name}</Label>
                    <div className="relative flex items-start w-full" style={containerStyle}>
                        {FieldIcon && <FieldIcon className="absolute left-3 top-4 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
                        <Textarea 
                            placeholder={field.description} 
                            className={cn(commonInputClass, "pt-3")} 
                            style={{color: styles.bodyColor}}
                        />
                    </div>
                </div>
            );
        case 'select':
            return (
                <div className="space-y-2">
                    <Label style={{color: styles.bodyColor}}>{field.name}</Label>
                    <div className="relative flex items-center w-full" style={containerStyle}>
                        {FieldIcon && <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
                        <Select>
                            <SelectTrigger className={cn(commonInputClass, 'h-auto')}>
                                <SelectValue placeholder={field.description} />
                            </SelectTrigger>
                            <SelectContent>
                                {field.options?.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            );
        case 'checkbox':
            return (
                <div className="space-y-3 pt-2">
                    <p className="text-sm ml-2" style={{color: styles.bodyColor}}>{field.name}</p>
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
                     <p className="text-sm ml-2" style={{color: styles.bodyColor}}>{field.name}</p>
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
                <div className="space-y-2">
                    <Label style={{color: styles.bodyColor}}>{field.name}</Label>
                    <div className="relative flex items-center w-full" style={containerStyle}>
                        {FieldIcon && <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
                        <Input 
                            type={field.type === 'file' ? 'file' : field.type}
                            placeholder={field.description}
                            accept={field.accept}
                            className={commonInputClass}
                            style={{color: styles.bodyColor}}
                        />
                    </div>
                </div>
            );
    }
};

const SortableFormField = ({ stageId, field, onRemove, styles, onSelect, isSelected }) => {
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
        onSelect(stageId, field.id);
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
          onRemove(stageId, field.id);
        }}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};


const FormCard = ({
    stage,
    isLast,
    isFirst,
    isOnly,
    isPreviewing,
    onNext,
    onPrev,
    isSelected,
    onSelectStage,
    onDeleteStage,
    onFieldChange,
    onSelectField,
    listeners,
    attributes,
}) => {
    const { setNodeRef, isOver } = useDroppable({ id: stage.id, disabled: isPreviewing });
    
    const { styles, content, fields = [], selectedFieldId } = stage;

    const handleRemoveField = (stageId, fieldId) => {
        const newFields = fields.filter(f => f.id !== fieldId);
        onFieldChange(stageId, newFields);
    };
    
    const formStyle = {
        backgroundColor: styles.formBgColor,
        fontFamily: styles.bodyFont,
    };

    const headerAlignment = {
        'left': 'text-left',
        'center': 'text-center',
        'right': 'text-right'
    }[styles.textAlign] || 'text-center';


    return (
        <div 
            ref={setNodeRef}
            style={formStyle}
            className={cn(
                "w-[400px] rounded-lg transition-all relative group flex-shrink-0",
                isOver && !isPreviewing && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                isSelected && !isPreviewing ? "ring-2 ring-primary/80" : "ring-1 ring-border/20",
                "bg-card/50"
            )} 
            onClick={() => !isPreviewing && onSelectStage(stage.id, null)}
        >
            {!isPreviewing && (
                <>
                    <div {...attributes} {...listeners} className="absolute inset-x-0 top-0 h-16 cursor-grab"></div>
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 rounded-full z-10"
                        onClick={(e) => { e.stopPropagation(); onDeleteStage(stage.id); }}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </>
            )}
            
            <div className="p-8">
                <CardHeader className={cn("text-center pt-8 pb-8", headerAlignment)}>
                    <CardTitle style={{ fontFamily: styles.titleFont, color: styles.titleColor, fontSize: `${styles.titleSize}px`, fontWeight: 'bold' }}>{content.title}</CardTitle>
                    <CardDescription style={{ fontFamily: styles.bodyFont, color: styles.descriptionColor, fontSize: `${styles.descriptionSize}px` }}>
                    {content.description}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 min-h-48">
                    {fields.length === 0 ? (
                        <div className="text-center text-muted-foreground py-12 border-2 border-dashed border-border/50 rounded-lg">
                            <p>Arraste e solte os campos aqui</p>
                        </div>
                    ) : (
                        <SortableContext items={fields.map(f => f.id)} strategy={verticalListSortingStrategy} disabled={isPreviewing}>
                            <div className="space-y-4">
                                {fields.map(field => (
                                    <SortableFormField 
                                        key={field.id}
                                        stageId={stage.id}
                                        field={field} 
                                        onRemove={handleRemoveField} 
                                        styles={styles}
                                        onSelect={onSelectField}
                                        isSelected={!isPreviewing && selectedFieldId === field.id}
                                    />
                                ))}
                            </div>
                        </SortableContext>
                    )}
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row items-center gap-2 pt-4">
                     {isPreviewing ? (
                         <div className="flex w-full gap-2">
                            {!isFirst && (
                                <Button variant="outline" className="w-full h-12 text-lg" onClick={onPrev}>
                                    <ArrowLeft className="mr-2" /> Voltar
                                </Button>
                            )}
                            {!isLast ? (
                                 <Button className="w-full h-12 text-lg" onClick={onNext} style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: `${styles.borderRadius}px` }}>
                                    Avançar <ArrowRight className="ml-2" />
                                </Button>
                            ) : (
                                <Button type="submit" className="w-full h-12 text-lg" style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: `${styles.borderRadius}px` }}>
                                    {content.buttonText}
                                </Button>
                            )}
                         </div>
                     ) : (
                        <Button type="submit" className="w-full h-12 text-lg" style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: `${styles.borderRadius}px` }}>
                            {content.buttonText}
                        </Button>
                     )}
                </CardFooter>
            </div>
        </div>
    );
};

const SortableFormCard = (props) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: props.stage.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style}>
            <FormCard {...props} attributes={attributes} listeners={listeners} />
        </div>
    );
};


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
    titleFont: 'Inter',
    bodyFont: 'Inter',
    titleSize: 24,
    descriptionSize: 14,
    labelSize: 14,
    maxWidth: 100,
    padding: 32,
    borderRadius: 12,
    textAlign: 'center' as 'left' | 'center' | 'right',
};

const defaultContent = {
    title: 'Quero acesso antecipado!',
    description: 'Receba o convite em primeira mão.',
    buttonText: 'Garantir minha vaga',
};

const createNewStage = (title: string = 'Nova Etapa') => {
    const stageId = `stage-${Date.now()}`;
    return {
        id: stageId,
        fields: [],
        styles: { ...defaultStyles },
        content: { ...defaultContent, title },
        selectedFieldId: null,
    };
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
    
    const baseId = field.id.split('-')[0] + '-' + field.id.split('-')[1];
    const fieldDefinition = initialFieldGroups.flatMap(g => g.fields).find(f => f.id === baseId);
    const FieldIcon = fieldDefinition ? fieldDefinition.icon : PenSquare;

    const hasOptions = ['radio', 'checkbox', 'select'].includes(field.type);

    return (
        <div className="p-4 space-y-6" onClick={(e) => e.stopPropagation()}>
             <header className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                {FieldIcon && <FieldIcon className="h-6 w-6 text-primary" />}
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

const StyleControl = ({ label, children, icon: Icon }) => (
    <div className="space-y-2">
        <Label className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4" /> {label}</Label>
        {children}
    </div>
);

function EditorPage() {
    const [isMounted, setIsMounted] = useState(false);
    const [isPreview, setIsPreview] = useState(false);
    const [stages, setStages] = useState([]);
    const [selectedStageId, setSelectedStageId] = useState<string | null>(null);
    const [fieldSearch, setFieldSearch] = useState('');
    const [previewMode, setPreviewMode] = useState('desktop');
    const [activeDragId, setActiveDragId] = useState<string | null>(null);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [currentPreviewStage, setCurrentPreviewStage] = useState(0);

    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

    useEffect(() => {
        setIsMounted(true);
        if (stages.length === 0) {
            const initialStage = createNewStage('Etapa Inicial');
            setStages([initialStage]);
            setSelectedStageId(initialStage.id);
        }
    }, [stages.length]);

    useEffect(() => {
        if (isPreview) {
            setCurrentPreviewStage(0);
        }
    }, [isPreview]);

    const updateStageData = useCallback((stageId: string, partialData: any) => {
        setStages((prevStages) =>
            prevStages.map((stage) =>
                stage.id === stageId
                    ? { ...stage, ...partialData }
                    : stage
            )
        );
    }, []);

    const updateFieldData = useCallback((stageId, fieldId, key, value) => {
        setStages((prevStages) =>
            prevStages.map((stage) => {
                if (stage.id === stageId) {
                    const newFields = stage.fields.map(f => {
                        if (f.id === fieldId) {
                            return { ...f, [key]: value };
                        }
                        return f;
                    });
                    return { ...stage, fields: newFields };
                }
                return stage;
            })
        );
    }, []);

    
    const addStage = useCallback(() => {
        const newStage = createNewStage(`Etapa ${stages.length + 1}`);
        setStages((currentStages) => [...currentStages, newStage]);
        setSelectedStageId(newStage.id);
    }, [stages]);
    
    const deleteStage = useCallback((stageId: string) => {
        setStages(sts => sts.filter(s => s.id !== stageId));
        if (selectedStageId === stageId) {
            setSelectedStageId(stages.length > 1 ? stages.find(s => s.id !== stageId)?.id ?? null : null);
        }
    }, [stages, selectedStageId]);
    
    const onSelectField = useCallback((stageId, fieldId) => {
        updateStageData(stageId, { selectedFieldId: fieldId });
        setSelectedStageId(stageId);
    }, [updateStageData]);
    
    const onFieldChange = useCallback((stageId, newFields) => {
        setStages(currentStages => currentStages.map(stage => {
            if (stage.id === stageId) {
                return { ...stage, fields: newFields };
            }
            return stage;
        }));
    }, [setStages]);
    
    const handleDragStart = useCallback((event) => {
        setActiveDragId(event.active.id);
    }, []);

    const handleDragEnd = useCallback((event: DragEndEvent) => {
        setActiveDragId(null);
        const { active, over } = event;
    
        if (!over) return;
    
        const activeId = active.id.toString();
        const overId = over.id.toString();
    
        // Case 1: Dragging a new field from the sidebar
        if (activeId.startsWith('sidebar-')) {
            const fieldData = active.data.current;
            const targetStage = stages.find(s => s.id === overId);
    
            if (fieldData && targetStage) {
                const newField = { ...fieldData, id: `${fieldData.id}-${Date.now()}` };
                setStages(currentStages =>
                    currentStages.map(stage => {
                        if (stage.id === overId) {
                            return { ...stage, fields: [...stage.fields, newField], selectedFieldId: newField.id };
                        }
                        return stage;
                    })
                );
                setSelectedStageId(overId);
            }
            return;
        }
    
        // Case 2: Reordering stages
        const isStageDrag = activeId.startsWith('stage-') && overId.startsWith('stage-');
        if (isStageDrag && activeId !== overId) {
            const oldIndex = stages.findIndex(s => s.id === activeId);
            const newIndex = stages.findIndex(s => s.id === overId);
            if (oldIndex !== -1 && newIndex !== -1) {
                setStages(stages => arrayMove(stages, oldIndex, newIndex));
            }
            return;
        }

        // Case 3: Reordering fields within a stage
        const activeStage = stages.find(s => s.fields.some(f => f.id === activeId));
        const overStage = stages.find(s => s.id === overId || s.fields.some(f => f.id === overId));

        if (activeStage && overStage && activeStage.id === overStage.id) {
             const oldIndex = activeStage.fields.findIndex(f => f.id === activeId);
             const newIndex = activeStage.fields.findIndex(f => f.id === overId);
 
             if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
                 onFieldChange(activeStage.id, arrayMove(activeStage.fields, oldIndex, newIndex));
             }
        }

    }, [stages, onFieldChange]);


    const onSelectStage = useCallback((stageId, fieldId) => {
        setSelectedStageId(stageId);
        updateStageData(stageId, { selectedFieldId: fieldId });
    }, [updateStageData]);

    const selectedStage = useMemo(() => stages.find(s => s.id === selectedStageId), [stages, selectedStageId]);
    
    const selectedField = useMemo(() => {
        if (!selectedStage || selectedStage.selectedFieldId === null) return null;
        return selectedStage.fields.find(f => f.id === selectedStage.selectedFieldId);
    }, [selectedStage]);

    const filteredFieldGroups = React.useMemo(() => {
        if (!fieldSearch) return initialFieldGroups;
        return initialFieldGroups
            .map(group => ({ ...group, fields: group.fields.filter(field => field.name.toLowerCase().includes(fieldSearch.toLowerCase())) }))
            .filter(group => group.fields.length > 0);
    }, [fieldSearch]);

    const handleStyleChange = useCallback((key, value) => {
        if (!selectedStageId || !selectedStage) return;
        const newStyles = { ...selectedStage.styles, [key]: value };
        updateStageData(selectedStageId, { styles: newStyles });
    }, [selectedStageId, selectedStage, updateStageData]);

    const handleContentChange = useCallback((key, value) => {
        if (!selectedStageId || !selectedStage) return;
        const newContent = { ...selectedStage.content, [key]: value };
        updateStageData(selectedStageId, { content: newContent });
    }, [selectedStageId, selectedStage, updateStageData]);
    
    const currentStyles = selectedStage ? selectedStage.styles : defaultStyles;
    const content = selectedStage ? selectedStage.content : defaultContent;

    const activeFieldData = useMemo(() => {
        if (!activeDragId || !activeDragId.toString().startsWith('sidebar-')) return null;
        const fieldId = activeDragId.toString().replace('sidebar-', '');
        return initialFieldGroups.flatMap(g => g.fields).find(f => f.id === fieldId);
    }, [activeDragId]);

    if (!isMounted) {
      return (
        <div className="h-screen w-full flex items-center justify-center bg-muted">
            <p>Carregando editor...</p>
        </div>
      )
    }
  
    const stageToPreview = stages[currentPreviewStage];

    return (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd} collisionDetection={closestCenter}>
            <div className="h-screen flex flex-col overflow-hidden">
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
                                        <Input placeholder="Buscar campo..." className="pl-10" value={fieldSearch} onChange={(e) => setFieldSearch(e.target.value)} />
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
                                                        {group.fields.map(field => <DraggableField key={field.id} field={field} />)}
                                                    </div>
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>
                            </TabsContent>
                            <TabsContent value="style" className="flex flex-col flex-1 min-h-0 data-[state=inactive]:hidden">
                                <div className="flex-1 overflow-y-auto min-h-0">
                                    {!selectedStage && <div className="p-4 text-center text-muted-foreground">Selecione uma etapa para editar.</div>}
                                    {selectedStage && selectedField ? (
                                        <FieldPropertiesPanel 
                                            field={selectedField}
                                            onUpdate={(key, value) => updateFieldData(selectedStage.id, selectedField.id, key, value)}
                                        />
                                    ) : selectedStage && (
                                      <div className="p-4 space-y-6">
                                            <StyleControl label="Conteúdo" icon={PenSquare}>
                                                <div className="space-y-2">
                                                    <div><Label className="text-xs">Título</Label><Input value={content.title} onChange={e => handleContentChange('title', e.target.value)} /></div>
                                                    <div><Label className="text-xs">Descrição</Label><Textarea value={content.description} onChange={e => handleContentChange('description', e.target.value)} /></div>
                                                    <div><Label className="text-xs">Botão</Label><Input value={content.buttonText} onChange={e => handleContentChange('buttonText', e.target.value)} /></div>
                                                </div>
                                            </StyleControl>
                                             <StyleControl label="Alinhamento" icon={AlignCenter}>
                                                <div className="flex items-center justify-center p-1 bg-muted rounded-lg">
                                                    <Button variant={currentStyles.textAlign === 'left' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => handleStyleChange('textAlign', 'left')}><AlignLeft className="h-5 w-5"/></Button>
                                                    <Button variant={currentStyles.textAlign === 'center' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => handleStyleChange('textAlign', 'center')}><AlignCenter className="h-5 w-5"/></Button>
                                                    <Button variant={currentStyles.textAlign === 'right' ? 'secondary' : 'ghost'} size="icon" className="flex-1 h-8" onClick={() => handleStyleChange('textAlign', 'right')}><AlignRight className="h-5 w-5"/></Button>
                                                </div>
                                            </StyleControl>
                                            <StyleControl label="Tamanhos" icon={Type}>
                                                 <div className="flex justify-between items-center text-xs"><Label>Título</Label><span>{currentStyles.titleSize}px</span></div>
                                                 <Slider value={[currentStyles.titleSize]} onValueChange={([v]) => handleStyleChange('titleSize', v)} max={64} min={12} step={1} />
                                                 <div className="flex justify-between items-center text-xs"><Label>Descrição</Label><span>{currentStyles.descriptionSize}px</span></div>
                                                 <Slider value={[currentStyles.descriptionSize]} onValueChange={([v]) => handleStyleChange('descriptionSize', v)} max={24} min={10} step={1} />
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
                                                <Select value={currentStyles.titleFont} onValueChange={v => handleStyleChange('titleFont', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>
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
                                                </SelectContent></Select>
                                                <Select value={currentStyles.bodyFont} onValueChange={v => handleStyleChange('bodyFont', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>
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
                                                </SelectContent></Select>
                                            </StyleControl>
                                      </div>
                                    )}
                                </div>
                            </TabsContent>
                        </Tabs>
                    </aside>
                    <main className="flex-1 flex flex-col min-h-0 bg-muted/30 relative" onClick={() => selectedStageId && onSelectStage(selectedStageId, null)}>
                        <header className="flex items-center justify-between p-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-20">
                            <div className="flex items-center gap-4">
                                <Button variant="outline" size="icon" asChild><Link href="/dashboard"><ArrowLeft className="h-4 w-4" /></Link></Button>
                                <div className="flex-1">
                                    <h1 className="text-lg sm:text-xl font-bold font-headline">Editor: Formulário Principal</h1>
                                    <p className="text-sm text-muted-foreground hidden sm:block">Adicione etapas para criar um fluxo de formulários.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoomLevel(z => Math.max(0.2, z - 0.1))}><ZoomOut className="h-4 w-4"/></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoomLevel(1)}><RotateCcw className="h-4 w-4"/></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoomLevel(z => Math.min(2, z + 0.1))}><ZoomIn className="h-4 w-4"/></Button>
                                </div>
                                <Button variant="outline" size="sm" onClick={addStage}><PlusCircle className="mr-2 h-4 w-4" /> Nova Etapa</Button>
                                <Button variant="outline" size="sm" onClick={() => setIsPreview(true)}><Eye className="mr-2 h-4 w-4" /> Visualizar</Button>
                                <Button variant="default" size="sm" asChild><Link href="/dashboard/embed"><Save className="mr-2 h-4 w-4" /> Salvar</Link></Button>
                            </div>
                        </header>
                        <div className="flex-1 w-full overflow-auto p-8">
                            <div 
                                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 transition-transform duration-300"
                                style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top left' }}
                            >
                                <SortableContext items={stages.map(s => s.id)} strategy={rectSwappingStrategy}>
                                    {stages.map((stage) => (
                                        <SortableFormCard 
                                            key={stage.id}
                                            stage={stage}
                                            isSelected={stage.id === selectedStageId}
                                            onSelectStage={onSelectStage}
                                            onDeleteStage={deleteStage}
                                            onFieldChange={onFieldChange}
                                            onSelectField={onSelectField}
                                        />
                                    ))}
                                </SortableContext>
                           </div>
                        </div>
                    </main>
                </div>
            </div>
            <DragOverlay>
                {activeDragId && activeDragId.toString().startsWith('sidebar-') && activeFieldData ? (
                    <div className="flex items-center gap-3 p-3 rounded-md bg-muted/80 border border-primary/50 shadow-lg">
                        <activeFieldData.icon className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm font-medium">{activeFieldData.name}</span>
                    </div>
                ) : null}
            </DragOverlay>
            <Dialog open={isPreview} onOpenChange={setIsPreview}>
                <DialogContent className="sm:max-w-[90%] md:max-w-[80%] lg:max-w-[70%] xl:max-w-[60%] h-[85vh] p-0 bg-transparent border-none shadow-none">
                  <div className="w-full h-full bg-background/80 backdrop-blur-lg rounded-xl border border-border/20 flex flex-col">
                    <header className="p-4 border-b border-border/20 flex items-center justify-between shrink-0">
                       <div>
                          <DialogTitle>Visualização do Formulário</DialogTitle>
                          <DialogDescription>Veja como seu formulário se comporta em diferentes tamanhos de tela.</DialogDescription>
                       </div>
                       <div className="flex items-center gap-2">
                            <Tabs value={previewMode} onValueChange={setPreviewMode} className="w-full">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="desktop"><Monitor className="w-4 h-4 mr-2"/> Desktop</TabsTrigger>
                                    <TabsTrigger value="mobile"><Smartphone className="w-4 h-4 mr-2"/> Mobile</TabsTrigger>
                                </TabsList>
                            </Tabs>
                            <DialogClose asChild>
                                <Button variant="ghost" size="icon"><X className="h-4 w-4"/></Button>
                            </DialogClose>
                       </div>
                    </header>
                    <div className="flex-1 min-h-0 flex items-center justify-center p-4 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] [background-size:32px_32px]">
                       <div
                        className={cn(
                            'w-full h-full transition-all duration-300 flex items-center justify-center',
                            previewMode === 'mobile' && 'max-w-sm mx-auto'
                        )}
                        >
                        {previewMode === 'desktop' ? (
                            <div className="h-full w-full bg-background/80 rounded-md border border-border/20 shadow-2xl flex flex-col">
                                <div className="flex items-center gap-2 p-3 border-b border-border/20 shrink-0 bg-muted/50">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                                <div className="flex-1 overflow-y-auto p-8 bg-muted/10">
                                     <div className={cn("mx-auto flex flex-col items-center gap-8 justify-center")}>
                                        {stageToPreview ? (
                                           <FormCard 
                                                stage={stageToPreview}
                                                isSelected={false}
                                                isFirst={currentPreviewStage === 0}
                                                isLast={currentPreviewStage === stages.length - 1}
                                                isOnly={stages.length === 1}
                                                isPreviewing={true}
                                                onNext={() => setCurrentPreviewStage(i => Math.min(i + 1, stages.length - 1))}
                                                onPrev={() => setCurrentPreviewStage(i => Math.max(i - 1, 0))}
                                                onSelectStage={() => {}}
                                                onDeleteStage={() => {}}
                                                onFieldChange={() => {}}
                                                onSelectField={() => {}}
                                                attributes={{}}
                                                listeners={{}}
                                            />
                                        ) : <div className="p-4 text-center text-white/50">Nenhuma etapa para visualizar.</div>}
                                     </div>
                                </div>
                            </div>
                        ) : (
                           <div className="bg-black border-8 border-gray-800 rounded-[40px] shadow-2xl h-full w-full overflow-hidden">
                                <div className="h-full w-full bg-background rounded-[32px] overflow-y-auto">
                                    <div className="p-2 space-y-4">
                                         {stageToPreview ? (
                                           <FormCard 
                                                stage={stageToPreview}
                                                isSelected={false}
                                                isFirst={currentPreviewStage === 0}
                                                isLast={currentPreviewStage === stages.length - 1}
                                                isOnly={stages.length === 1}
                                                isPreviewing={true}
                                                onNext={() => setCurrentPreviewStage(i => Math.min(i + 1, stages.length - 1))}
                                                onPrev={() => setCurrentPreviewStage(i => Math.max(i - 1, 0))}
                                                onSelectStage={() => {}}
                                                onDeleteStage={() => {}}
                                                onFieldChange={() => {}}
                                                onSelectField={() => {}}
                                                attributes={{}}
                                                listeners={{}}
                                            />
                                        ) : <div className="p-4 text-center text-muted-foreground">Nenhuma etapa para visualizar.</div>}
                                    </div>
                                </div>
                            </div>
                        )}
                        </div>
                    </div>
                  </div>
                </DialogContent>
            </Dialog>
        </DndContext>
    );
}

export default function EditorPageWrapper() {
    return <EditorPage />;
}
