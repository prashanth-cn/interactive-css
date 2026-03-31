import React, { useState, useEffect } from 'react';
import { CSSProperty } from '../lib/css-data';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';

interface PropertyDemoProps {
  property: CSSProperty;
}

export function PropertyDemo({ property }: PropertyDemoProps) {
  const [selectedValue, setSelectedValue] = useState(property.defaultValue);

  useEffect(() => {
    setSelectedValue(property.defaultValue);
  }, [property]);

  const getDemoStyles = (): React.CSSProperties => {
    const styles: any = {
      [property.name]: selectedValue,
    };

    // Special handling for properties that apply to the container
    if (property.category === 'Flexbox' && !['align-self', 'flex-grow', 'flex-shrink', 'flex-basis'].includes(property.name)) {
      styles.display = 'flex';
      styles.minHeight = '240px';
      styles.padding = '1rem';
      styles.gap = '1rem';
      styles.backgroundColor = '#f1f5f9';
      styles.borderRadius = '0.75rem';
      styles.border = '2px dashed #cbd5e1';
    }

    if (property.category === 'Grid' && property.name.startsWith('grid-')) {
      styles.display = 'grid';
      styles.gridTemplateColumns = 'repeat(3, 1fr)';
      styles.gridTemplateRows = 'repeat(2, 100px)';
      styles.minHeight = '240px';
      styles.padding = '1rem';
      styles.gap = '1rem';
      styles.backgroundColor = '#f1f5f9';
      styles.borderRadius = '0.75rem';
      styles.border = '2px dashed #cbd5e1';
    }

    if (property.id === 'overflow') {
        styles.width = '200px';
        styles.height = '150px';
        styles.border = '2px solid #3b82f6';
        styles.padding = '10px';
        styles.backgroundColor = '#fff';
    }

    if (property.id === 'z-index') {
        styles.position = 'absolute';
        styles.top = '40px';
        styles.left = '40px';
        styles.width = '120px';
        styles.height = '120px';
        styles.backgroundColor = '#3b82f6';
        styles.display = 'flex';
        styles.itemsCenter = 'center';
        styles.justifyContent = 'center';
        styles.color = '#fff';
        styles.fontWeight = 'bold';
        styles.borderRadius = '8px';
        styles.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        styles.border = '2px solid #2563eb';
    }

    if (property.id === 'visibility') {
        styles.backgroundColor = '#3b82f6';
        styles.padding = '20px';
        styles.color = '#white';
        styles.borderRadius = '8px';
    }

    return styles;
  };

  const renderDemoContent = () => {
    // Z-INDEX SPECIAL DEMO
    if (property.id === 'z-index') {
        return (
            <div className="relative w-full h-64 bg-slate-50 rounded-xl border border-slate-200 p-4">
                <div className="absolute top-10 left-10 w-32 h-32 bg-red-500/80 rounded-lg flex items-center justify-center text-white font-bold shadow-md z-0">
                    z-index: 0
                </div>
                <div style={getDemoStyles()} className="transition-all duration-300">
                    Target (z-index: {selectedValue})
                </div>
                <div className="absolute top-20 left-20 w-32 h-32 bg-green-500/80 rounded-lg flex items-center justify-center text-white font-bold shadow-md z-10">
                    z-index: 10
                </div>
            </div>
        );
    }

    // OVERFLOW SPECIAL DEMO
    if (property.id === 'overflow') {
        return (
            <div className="flex flex-col items-center gap-4">
                <div style={getDemoStyles()} className="transition-all duration-300">
                    <div className="w-[300px] h-[300px] bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg p-4 text-white text-xs">
                        This is a large content area (300x300px) inside a smaller container (200x150px). 
                        Watch how the overflow property handles this excess content.
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </div>
                </div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">Container (200x150px)</p>
            </div>
        );
    }

    // VISIBILITY SPECIAL DEMO
    if (property.id === 'visibility' || property.id === 'display') {
        return (
            <div className="space-y-4">
                <div className="flex gap-4 p-4 bg-slate-50 border rounded-lg h-32 items-center justify-center">
                    <div className="p-4 bg-slate-300 rounded text-slate-600 font-bold">Item A</div>
                    <div style={getDemoStyles()} className="transition-all duration-300 flex items-center justify-center text-white font-bold">
                        TARGET
                    </div>
                    <div className="p-4 bg-slate-300 rounded text-slate-600 font-bold">Item B</div>
                </div>
                <p className="text-center text-xs text-muted-foreground italic">
                    {property.id === 'visibility' 
                        ? "Note how 'hidden' preserves space, while 'visible' shows the element."
                        : "Note how 'none' removes the element from the layout entirely."}
                </p>
            </div>
        )
    }

    // POSITION SPECIAL DEMO
    if (property.id === 'position') {
        return (
            <div className="relative w-full h-64 bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl overflow-hidden p-4">
                <div className="p-4 bg-slate-200 rounded mb-4 text-slate-500 text-xs">Sibling Element (Static)</div>
                <div style={getDemoStyles()} className={cn(
                    "p-6 rounded-lg text-white font-bold shadow-lg transition-all duration-300",
                    selectedValue === 'static' ? "bg-slate-400" : "bg-blue-600 ring-4 ring-blue-300"
                )}>
                    {selectedValue.toUpperCase()} TARGET
                    {selectedValue !== 'static' && <span className="block text-[10px] font-normal mt-1">(top: 20px, left: 20px)</span>}
                </div>
                <div className="p-4 bg-slate-200 rounded mt-4 text-slate-500 text-xs">Another Sibling</div>
                {/* Apply top/left manually for positioned demo */}
                {selectedValue !== 'static' && (
                    <style dangerouslySetInnerHTML={{ __html: `
                        .position-target { 
                            top: 20px; 
                            left: 20px; 
                        }
                    `}} />
                )}
            </div>
        )
    }

    // FLEXBOX CONTAINER DEMO
    if (property.category === 'Flexbox' && !['align-self', 'flex-grow', 'flex-shrink', 'flex-basis'].includes(property.name)) {
        return (
            <div style={getDemoStyles()} className="transition-all duration-500">
                <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold shadow-md">1</div>
                <div className="w-24 h-24 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold shadow-md">2</div>
                <div className="w-16 h-16 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold shadow-md">3</div>
            </div>
        )
    }

    // GRID CONTAINER DEMO
    if (property.category === 'Grid' && property.name.startsWith('grid-')) {
        return (
            <div style={getDemoStyles()} className="transition-all duration-500">
                <div className="bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">1</div>
                <div className="bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">2</div>
                <div className="bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">3</div>
                <div className="bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">4</div>
                <div className="bg-cyan-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">5</div>
                <div className="bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">6</div>
            </div>
        )
    }

    // DEFAULT BOX DEMO
    return (
        <div className="p-12 bg-slate-50 border rounded-2xl flex items-center justify-center min-h-[300px]">
            <div 
                style={getDemoStyles()} 
                className="transition-all duration-500 ease-in-out shadow-xl p-8 bg-blue-500 text-white rounded-lg"
            >
                {property.category === 'Typography' ? (
                    <p className="max-w-md leading-relaxed">
                        The quick brown fox jumps over the lazy dog. 
                        Interactive CSS visualizations help developers understand 
                        the impact of each property in a real-world layout.
                    </p>
                ) : "Sample Element"}
            </div>
        </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                {property.category}
            </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4">
            <h2 className="text-4xl font-extrabold tracking-tight">{property.name}</h2>
            <a 
                href={`https://developer.mozilla.org/en-US/docs/Web/CSS/${property.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-500 hover:underline flex items-center gap-1 mt-1"
            >
                <Info className="size-3" />
                MDN Documentation
            </a>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            {property.description}
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Interactive Preview
                </h3>
                <div className="bg-white border rounded-2xl p-8 shadow-sm min-h-[400px] flex items-center justify-center overflow-auto">
                    <div className="w-full max-w-2xl">
                        {renderDemoContent()}
                    </div>
                </div>
            </div>
        </div>

        <div className="space-y-6">
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    Controls
                </h3>
                <div className="bg-slate-50 border rounded-xl p-6 space-y-4">
                    <div className="grid grid-cols-1 gap-2">
                        {property.values.map((value) => (
                            <Button
                                key={value}
                                variant={selectedValue === value ? "default" : "outline"}
                                onClick={() => setSelectedValue(value)}
                                className={cn(
                                    "justify-start h-auto py-3 px-4 transition-all text-sm font-mono",
                                    selectedValue === value && "ring-2 ring-primary ring-offset-2"
                                )}
                            >
                                {value}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    CSS Code
                </h3>
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative p-5 bg-zinc-950 rounded-lg text-zinc-100 font-mono text-sm leading-relaxed overflow-x-auto shadow-xl">
                        <pre>
                        <code>{`.element {
  ${property.name}: ${selectedValue};
}`}</code>
                        </pre>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
