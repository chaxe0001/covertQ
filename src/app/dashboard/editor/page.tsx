
'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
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
  ArrowDown,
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
  DialogClose
} from "@/components/ui/dialog"
import { cn } from '@/lib/utils';
import { DndContext, useDraggable, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors, DragOverlay, Active } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { cloneDeep } from 'lodash';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import ReactFlow, {
    Controls,
    Background,
    applyNodeChanges,
    applyEdgeChanges,
    addEdge,
    Handle,
    Position,
    Node,
    Edge,
    NodeChange,
    EdgeChange,
    Connection,
    useReactFlow,
    ReactFlowProvider,
    useNodesState,
    useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useIsMobile } from '@/hooks/use-mobile';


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

const DraggableField = ({ field, onDragStart }) => {
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        onDragStart={(event) => onDragStart(event, field)}
                        draggable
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
    
    // This is a bit of a hack to get the original icon back, since functions can't be stored in state easily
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
            <div className="relative flex items-center w-full" style={containerStyle}>
                {FieldIcon && <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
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
                    {FieldIcon && <FieldIcon className="absolute left-3 top-4 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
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
            );
        case 'checkbox':
            return (
                <div className="space-y-3 pt-2">
                    <p className="text-sm ml-2" style={{color: styles.bodyColor}}>{field.description}</p>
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
                     <p className="text-sm ml-2" style={{color: styles.bodyColor}}>{field.description}</p>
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
                    {FieldIcon && <FieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />}
                    <Input 
                        type={field.type === 'file' ? 'file' : field.type}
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
          onRemove(field.id);
        }}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};


const FormCard = ({
    nodeId,
    data,
    isConnectable,
    ...props
}) => {
    const {
        formPages,
        currentPageIndex,
        styles,
        content,
        selectedFieldId,
        onSelectField,
        onFieldChange,
        isLast,
        onDeleteNode
    } = data;
    
    const sensors = useSensors(useSensor(PointerSensor));

    if (!formPages || !styles || !content) {
        return <div className="p-4">Carregando...</div>; 
    }
    
    const pageData = formPages[currentPageIndex];
    if (!pageData) return <div className="p-4">Página não encontrada</div>;

    const formFields = pageData.fields || [];

    const handleRemoveField = (fieldId) => {
        const newFields = formFields.filter(f => f.id !== fieldId);
        onFieldChange(newFields);
    };

    const handleSortEnd = (event) => {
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
        width: '400px'
    };

    const headerAlignment = {
        'left': 'text-left',
        'center': 'text-center',
        'right': 'text-right'
    }[styles.textAlign] || 'text-center';


    return (
        <div 
            style={formStyle} 
            className={cn("w-full mx-auto transition-all relative group")} 
            onClick={() => onSelectField(null)}
        >
            <Handle type="target" position={Position.Left} className="!bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            <Handle type="source" position={Position.Right} className="!bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 rounded-full z-10"
                onClick={(e) => { e.stopPropagation(); onDeleteNode(nodeId); }}
            >
                <Trash2 className="h-4 w-4" />
            </Button>
            
            <CardHeader className={cn("text-center pt-8 pb-8", headerAlignment)}>
                <CardTitle style={{ fontFamily: styles.titleFont, color: styles.titleColor, fontSize: `${styles.titleSize}px`, fontWeight: 'bold' }}>{content.title.toUpperCase()}</CardTitle>
                <CardDescription style={{ fontFamily: styles.bodyFont, color: styles.descriptionColor, fontSize: `${styles.descriptionSize}px` }}>
                  {content.description}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 min-h-48">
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

const createNewNodeData = (title: string = 'Nova Etapa', position = { x: 0, y: 0 }) => {
    const nodeId = `node-${Date.now()}`;
    return {
        id: nodeId,
        type: 'formNode',
        position,
        data: {
            nodeId,
            formPages: [{ id: `page-${Date.now()}`, fields: [] }],
            currentPageIndex: 0,
            styles: { ...defaultStyles },
            content: { ...defaultContent, title },
            selectedFieldId: null,
        }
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

const SortableNodeItem = ({ node }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: node.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} className="p-2 bg-muted/50 rounded-md">
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" {...listeners} className="cursor-grab">
                    <GripVertical className="h-5 w-5" />
                </Button>
                <span className="font-medium flex-1">{node.data.content.title}</span>
            </div>
        </div>
    );
};


const EditorPage = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [isPreview, setIsPreview] = useState(false);
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [fieldSearch, setFieldSearch] = useState('');
    const [previewMode, setPreviewMode] = useState('desktop');
    const [isOrderingOpen, setIsOrderingOpen] = useState(false);
    const [draggedField, setDraggedField] = useState<any>(null);
    
    const onConnect = useCallback((params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

    useEffect(() => {
        setIsMounted(true);
        if (nodes.length === 0) {
            const initialNode = createNewNodeData('Etapa Inicial', { x: 250, y: 100 });
            setNodes([initialNode]);
            setSelectedNodeId(initialNode.id);
        }
    }, [setNodes, nodes.length]);

    const updateNodeData = useCallback((nodeId: string, partialData: any) => {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...partialData } }
                    : node
            )
        );
    }, [setNodes]);

    const updateFieldData = useCallback((nodeId, fieldId, key, value) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === nodeId) {
                    const newFormPages = cloneDeep(node.data.formPages);
                    const page = newFormPages[node.data.currentPageIndex];
                    if (page) {
                        const fieldIndex = page.fields.findIndex(f => f.id === fieldId);
                        if (fieldIndex !== -1) {
                            page.fields[fieldIndex][key] = value;
                            return { ...node, data: { ...node.data, formPages: newFormPages } };
                        }
                    }
                }
                return node;
            })
        );
    }, [setNodes]);

    const sortedNodesForPreview = useMemo(() => {
      const nodeMap = new Map(nodes.map(n => [n.id, n]));
      const edgeMap = new Map(edges.map(e => [e.source, e.target]));
      const inDegree = new Map(nodes.map(n => [n.id, 0]));

      edges.forEach(e => {
          inDegree.set(e.target, (inDegree.get(e.target) || 0) + 1);
      });

      const queue = nodes.filter(n => (inDegree.get(n.id) || 0) === 0);
      const sorted = [];
      
      while(queue.length > 0) {
          const u = queue.shift()!;
          sorted.push(u);
          const targetId = edgeMap.get(u.id);
          if (targetId) {
              const currentInDegree = (inDegree.get(targetId) || 0) - 1;
              inDegree.set(targetId, currentInDegree);
              if (currentInDegree === 0) {
                  const targetNode = nodeMap.get(targetId);
                  if (targetNode) queue.push(targetNode);
              }
          }
      }
      
      // Fallback for cyclic graphs or disconnected components
      if (sorted.length !== nodes.length) {
          const unsortedNodes = nodes.filter(n => !sorted.find(sn => sn.id === n.id));
          return [...sorted, ...unsortedNodes];
      }
      return sorted;
    }, [nodes, edges]);
    
    const addNode = useCallback(() => {
        const lastNode = sortedNodesForPreview[sortedNodesForPreview.length - 1];
        const position = lastNode 
            ? { x: lastNode.position.x, y: lastNode.position.y + (lastNode.height || 400) + 100 }
            : { x: 250, y: 100 + (nodes.length * 500) };

        const newNode = createNewNodeData(`Etapa ${nodes.length + 1}`, position);
        const newNodes = [...nodes, newNode];
        setNodes(newNodes);

        // Auto-connect to the previous last node if it exists
        if (lastNode) {
            const newEdge = {
                id: `e-${lastNode.id}-${newNode.id}`,
                source: lastNode.id,
                target: newNode.id,
                type: 'smoothstep'
            };
            setEdges((eds) => addEdge(newEdge, eds));
        }
    }, [nodes, setNodes, setEdges]);
    
    const deleteNode = useCallback((nodeId: string) => {
        setNodes(nds => nds.filter(n => n.id !== nodeId));
        setEdges(eds => eds.filter(e => e.source !== nodeId && e.target !== nodeId));
        if (selectedNodeId === nodeId) {
            setSelectedNodeId(nodes.length > 1 ? nodes.find(n => n.id !== nodeId)?.id ?? null : null);
        }
    }, [nodes, selectedNodeId, setNodes, setEdges]);
    
    const onSelectField = useCallback((nodeId, fieldId) => {
        updateNodeData(nodeId, { selectedFieldId: fieldId });
        setSelectedNodeId(nodeId);
    }, [updateNodeData]);
    
    const onFieldChange = useCallback((nodeId, newFields) => {
        setNodes(currentNodes => currentNodes.map(node => {
            if (node.id === nodeId) {
                const newFormPages = cloneDeep(node.data.formPages);
                newFormPages[node.data.currentPageIndex].fields = newFields;
                return { ...node, data: { ...node.data, formPages: newFormPages } };
            }
            return node;
        }));
    }, [setNodes]);
    
    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();
            
            if (!reactFlowInstance || !draggedField) {
                return;
            }

            const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
            if (!reactFlowBounds) return;

            const position = reactFlowInstance.screenToFlowPosition({
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            });
            
            const targetNode = nodes.find(node => 
                position.x >= node.position.x &&
                position.x <= node.position.x + (node.width ?? 400) &&
                position.y >= node.position.y &&
                position.y <= node.position.y + (node.height ?? 800)
            );

            if (targetNode) {
                const newField = { ...draggedField, id: `${draggedField.id}-${Date.now()}` };

                setNodes((currentNodes) =>
                    currentNodes.map((node) => {
                        if (node.id === targetNode.id) {
                            const newFormPages = cloneDeep(node.data.formPages);
                            const currentPage = newFormPages[node.data.currentPageIndex];
                            if (!currentPage.fields) currentPage.fields = [];
                            currentPage.fields.push(newField);
                            return {
                                ...node,
                                data: {
                                    ...node.data,
                                    formPages: newFormPages,
                                    selectedFieldId: newField.id,
                                },
                            };
                        }
                        return node;
                    })
                );
                setSelectedNodeId(targetNode.id);
            }
            setDraggedField(null);
        },
        [reactFlowInstance, nodes, setNodes, draggedField]
    );

    const onDragStart = useCallback((event: React.DragEvent, field: any) => {
        setDraggedField(field);
        event.dataTransfer.setData('application/reactflow', JSON.stringify(field));
        event.dataTransfer.effectAllowed = 'move';
    }, []);


    const onNodeClick = useCallback((event, node) => {
        setSelectedNodeId(node.id);
    }, []);

    const selectedNode = useMemo(() => nodes.find(n => n.id === selectedNodeId), [nodes, selectedNodeId]);
    
    const selectedField = useMemo(() => {
        if (!selectedNode || selectedNode.data.selectedFieldId === null) return null;
        const page = selectedNode.data.formPages[selectedNode.data.currentPageIndex];
        return page?.fields.find(f => f.id === selectedNode.data.selectedFieldId);
    }, [selectedNode]);

    const filteredFieldGroups = React.useMemo(() => {
        if (!fieldSearch) return initialFieldGroups;
        return initialFieldGroups
            .map(group => ({ ...group, fields: group.fields.filter(field => field.name.toLowerCase().includes(fieldSearch.toLowerCase())) }))
            .filter(group => group.fields.length > 0);
    }, [fieldSearch]);

    const handleStyleChange = useCallback((key, value) => {
        if (!selectedNodeId) return;
        updateNodeData(selectedNodeId, { styles: { ...selectedNode.data.styles, [key]: value } });
    }, [selectedNodeId, selectedNode, updateNodeData]);

    const handleContentChange = useCallback((key, value) => {
        if (!selectedNodeId) return;
        updateNodeData(selectedNodeId, { content: { ...selectedNode.data.content, [key]: value } });
    }, [selectedNodeId, selectedNode, updateNodeData]);
    
    const currentStyles = selectedNode ? selectedNode.data.styles : defaultStyles;
    const content = selectedNode ? selectedNode.data.content : defaultContent;
    
    const nodeTypes = useMemo(() => ({
        formNode: (props) => (
            <FormCard {...props} data={{
                ...props.data, 
                onSelectField: (fieldId) => onSelectField(props.id, fieldId),
                onFieldChange: (fields) => onFieldChange(props.id, fields),
                onDeleteNode: deleteNode,
            }} />
        )
    }), [onSelectField, onFieldChange, deleteNode]);
    
    const handleNodeOrderChange = useCallback((event) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = sortedNodesForPreview.findIndex(n => n.id === active.id);
            const newIndex = sortedNodesForPreview.findIndex(n => n.id === over.id);
            
            const newSortedNodes = arrayMove(sortedNodesForPreview, oldIndex, newIndex);

            // Update node positions based on new order
            const updatedNodes = newSortedNodes.map((node, index) => ({
                ...node,
                position: { x: 250, y: 100 + index * 550 } // Adjust Y position based on order
            }));

            // Re-create edges based on new order
            const newEdges = [];
            for (let i = 0; i < updatedNodes.length - 1; i++) {
                 // Check if an edge between these nodes already exists to preserve its properties
                const existingEdge = edges.find(e => e.source === updatedNodes[i].id && e.target === updatedNodes[i+1].id);
                newEdges.push(existingEdge || {
                    id: `e-${updatedNodes[i].id}-${updatedNodes[i+1].id}`,
                    source: updatedNodes[i].id,
                    target: updatedNodes[i+1].id,
                    type: 'smoothstep'
                });
            }
            
            setNodes(updatedNodes);
            setEdges(newEdges);
            // Fit view after state update
            setTimeout(() => reactFlowInstance?.fitView(), 100);
        }
    }, [sortedNodesForPreview, setNodes, setEdges, reactFlowInstance, edges]);
    
    const processedNodes = useMemo(() => {
        return nodes.map(node => ({
            ...node,
            data: {
                ...node.data,
                isLast: !edges.some(e => e.source === node.id)
            }
        }));
    }, [nodes, edges]);

    const sensors = useSensors(useSensor(PointerSensor));

    if (!isMounted) {
      return null;
    }
  
    return (
        <>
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
                                                        {group.fields.map(field => <DraggableField key={field.id} field={field} onDragStart={onDragStart} />)}
                                                    </div>
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>
                            </TabsContent>
                            <TabsContent value="style" className="flex flex-col flex-1 min-h-0 data-[state=inactive]:hidden">
                                <div className="flex-1 overflow-y-auto min-h-0">
                                    {!selectedNode && <div className="p-4 text-center text-muted-foreground">Selecione uma etapa para editar.</div>}
                                    {selectedNode && selectedField ? (
                                        <FieldPropertiesPanel 
                                            field={selectedField}
                                            onUpdate={(key, value) => updateFieldData(selectedNode.id, selectedField.id, key, value)}
                                        />
                                    ) : selectedNode && (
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
                    <main className="flex-1 flex flex-col min-h-0 bg-muted/30 relative" onClick={() => selectedNodeId && onSelectField(selectedNodeId, null)}>
                        <header className="flex items-center justify-between p-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-20">
                            <div className="flex items-center gap-4">
                                <Button variant="outline" size="icon" asChild><Link href="/dashboard"><ArrowLeft className="h-4 w-4" /></Link></Button>
                                <div className="flex-1">
                                    <h1 className="text-lg sm:text-xl font-bold font-headline">Editor: Formulário Principal</h1>
                                    <p className="text-sm text-muted-foreground hidden sm:block">Conecte os formulários para criar um fluxo</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" onClick={addNode}><PlusCircle className="mr-2 h-4 w-4" /> Nova Etapa</Button>
                                <Button variant="outline" size="sm" onClick={() => setIsOrderingOpen(v => !v)}><ListOrdered className="mr-2 h-4 w-4" /> Ordenar Fluxo</Button>
                                <Button variant="outline" size="sm" onClick={() => setIsPreview(true)}><Eye className="mr-2 h-4 w-4" /> Visualizar</Button>
                                <Button variant="default" size="sm" asChild><Link href="/dashboard/embed"><Save className="mr-2 h-4 w-4" /> Salvar</Link></Button>
                            </div>
                        </header>
                        <div className="flex-1" ref={reactFlowWrapper} onDrop={onDrop} onDragOver={onDragOver}>
                            <ReactFlow
                                nodes={processedNodes}
                                edges={edges}
                                onNodesChange={onNodesChange}
                                onEdgesChange={onEdgesChange}
                                onConnect={onConnect}
                                onNodeClick={onNodeClick}
                                nodeTypes={nodeTypes}
                                onInit={setReactFlowInstance}
                                fitView
                                className="bg-muted/30"
                            >
                                <Controls />
                                <Background />
                            </ReactFlow>
                        </div>
                        {isOrderingOpen && (
                            <Card className="absolute top-20 right-4 z-20 w-80 shadow-2xl bg-card/80 backdrop-blur-lg">
                                <CardHeader>
                                    <CardTitle>Ordenar Etapas</CardTitle>
                                    <CardDescription>Arraste para reordenar.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {sortedNodesForPreview.length > 0 ? (
                                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleNodeOrderChange}>
                                            <SortableContext items={sortedNodesForPreview.map(n => n.id)} strategy={verticalListSortingStrategy}>
                                                <div className="space-y-2">
                                                    {sortedNodesForPreview.map(node => (
                                                        <SortableNodeItem key={node.id} node={node} />
                                                    ))}
                                                </div>
                                            </SortableContext>
                                        </DndContext>
                                    ) : <p className="text-sm text-muted-foreground text-center">Nenhuma etapa para ordenar.</p>}
                                </CardContent>
                            </Card>
                        )}
                    </main>
                </div>
            </div>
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
                    <div className="flex-1 min-h-0 flex items-center justify-center p-4">
                       <div
                        className={cn(
                            'w-full h-full transition-all duration-300',
                            previewMode === 'desktop' && 'bg-black/50 p-4 rounded-lg',
                            previewMode === 'mobile' && 'max-w-sm mx-auto'
                        )}
                        >
                        {previewMode === 'desktop' ? (
                            <div className="h-full w-full bg-black/80 rounded-md border border-border/20 shadow-2xl flex flex-col">
                                <div className="flex items-center gap-2 p-3 border-b border-border/20 shrink-0">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                                <div className="flex-1 overflow-y-auto p-4">
                                     <div className={cn("mx-auto space-y-4", 'max-w-xl')}>
                                        {sortedNodesForPreview.length > 0 ? (
                                           sortedNodesForPreview.map((node, index) => (
                                             <div key={node.id} className="first:pt-0 last:pb-0">
                                                <FormCard 
                                                  nodeId={node.id} 
                                                  data={{...node.data, isLast: index === sortedNodesForPreview.length - 1}}
                                                />
                                                {index < sortedNodesForPreview.length - 1 && (
                                                  <div className="flex justify-center"><ArrowDown className="h-8 w-8 text-muted-foreground my-4" /></div>
                                                )}
                                             </div>
                                           ))
                                        ) : <div className="p-4 text-center text-white/50">Nenhuma etapa para visualizar.</div>}
                                     </div>
                                </div>
                            </div>
                        ) : (
                           <div className="bg-black border-8 border-black rounded-[40px] shadow-2xl h-full w-full overflow-hidden">
                                <div className="h-full w-full bg-background rounded-[32px] overflow-y-auto">
                                    <div className="p-4 space-y-4">
                                         {sortedNodesForPreview.length > 0 ? (
                                           sortedNodesForPreview.map((node, index) => (
                                             <div key={node.id} className="first:pt-0 last:pb-0">
                                                <FormCard 
                                                  nodeId={node.id} 
                                                  data={{...node.data, isLast: index === sortedNodesForPreview.length - 1}}
                                                />
                                                {index < sortedNodesForPreview.length - 1 && (
                                                  <div className="flex justify-center"><ArrowDown className="h-8 w-8 text-muted-foreground my-4" /></div>
                                                )}
                                             </div>
                                           ))
                                        ) : <div className="p-4 text-center text-muted-foreground">Nenhuma etapa para visualizar.</div>}
                                    </div>
                                </div>
                            </div>
                        )}
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 p-4 border-t border-border/20 shrink-0">
                      <DialogClose asChild>
                        <Button variant="outline">Fechar</Button>
                      </DialogClose>
                    </div>
                  </div>
                </DialogContent>
            </Dialog>
        </>
    );
}

function EditorPageWrapper(props) {
    const isMobile = useIsMobile();
  
    if (isMobile === undefined) {
        return null; // ou um loader
    }
    
    return (
        <div className='h-screen flex flex-col overflow-hidden'>
            {isMobile ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                    <Card className="max-w-md">
                        <CardHeader>
                            <CardTitle>Editor Indisponível</CardTitle>
                            <CardDescription>O editor de formulários não está otimizado para dispositivos móveis. Por favor, acesse em um desktop.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link href="/dashboard">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Voltar ao Dashboard
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            ) : (
                <ReactFlowProvider>
                    <EditorPage {...props} />
                </ReactFlowProvider>
            )}
        </div>
    )
}

export default EditorPageWrapper;
