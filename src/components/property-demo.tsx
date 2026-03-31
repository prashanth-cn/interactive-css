import React, { useState, useEffect } from 'react';
import { CSSProperty } from '../lib/css-data';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

interface PropertyDemoProps {
  property: CSSProperty;
}

export function PropertyDemo({ property }: PropertyDemoProps) {
  const [selectedValue, setSelectedValue] = useState(property.defaultValue);

  // Reset selected value when property changes
  useEffect(() => {
    setSelectedValue(property.defaultValue);
  }, [property]);

  const getDemoStyles = (): React.CSSProperties => {
    const styles: any = {
      [property.name]: selectedValue,
    };

    // Category specific base styles
    if (property.category === 'Flexbox') {
      styles.display = 'flex';
      styles.minHeight = '200px';
      styles.border = '2px dashed #cbd5e1';
      styles.padding = '1rem';
      styles.gap = '1rem';
      styles.backgroundColor = '#f8fafc';
    }

    if (property.category === 'Grid') {
      styles.display = 'grid';
      styles.gridTemplateColumns = 'repeat(3, 1fr)';
      styles.minHeight = '200px';
      styles.border = '2px dashed #cbd5e1';
      styles.padding = '1rem';
      styles.gap = '1rem';
      styles.backgroundColor = '#f8fafc';
    }

    if (property.category === 'Spacing') {
        styles.border = '2px solid #3b82f6';
        styles.backgroundColor = '#dbeafe';
        styles.transition = 'all 0.3s ease';
    }

    if (property.category === 'Transitions') {
        styles.transitionProperty = 'all';
        styles.transitionDuration = '0.5s';
        styles.width = '100px';
        styles.height = '100px';
        styles.backgroundColor = '#3b82f6';
        styles.cursor = 'pointer';
    }

    if (property.category === 'Transforms') {
        styles.transition = 'transform 0.5s ease';
        styles.width = '100px';
        styles.height = '100px';
        styles.backgroundColor = '#3b82f6';
        styles.margin = '40px auto';
    }

    if (property.category === 'Backgrounds' && property.id !== 'background-color') {
        styles.backgroundImage = 'url(https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=400)';
        styles.width = '100%';
        styles.height = '200px';
        styles.border = '1px solid #e2e8f0';
    }

    return styles;
  };

  const renderChildren = () => {
    if (property.category === 'Flexbox' || property.category === 'Grid') {
      return (
        <>
          <div className="w-full h-16 bg-blue-500 rounded flex items-center justify-center text-white font-bold shadow-sm">1</div>
          <div className="w-full h-16 bg-red-500 rounded flex items-center justify-center text-white font-bold shadow-sm">2</div>
          <div className="w-full h-16 bg-green-500 rounded flex items-center justify-center text-white font-bold shadow-sm">3</div>
          <div className="w-full h-16 bg-amber-500 rounded flex items-center justify-center text-white font-bold shadow-sm">4</div>
        </>
      );
    }

    if (property.category === 'Typography') {
        return (
            <div className="p-4 bg-white border rounded">
                <p style={{ [property.name]: selectedValue }}>
                    The quick brown fox jumps over the lazy dog. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
            </div>
        );
    }

    if (property.category === 'Spacing') {
        return (
            <div className="bg-white border-2 border-dashed border-slate-300 p-4 inline-block">
                <div style={{ [property.name]: selectedValue }} className="bg-blue-500 text-white p-4 rounded shadow-md">
                    Target Element
                </div>
            </div>
        )
    }

    if (property.category === 'Transitions') {
        return <div className="flex items-center justify-center h-full text-white text-[10px] font-bold">HOVER ME</div>
    }

    if (property.id === 'object-fit') {
        return <img 
            src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=400" 
            alt="Sample" 
            className="w-full h-48 bg-slate-200"
            style={{ objectFit: selectedValue as any }}
        />
    }

    if (property.category === 'Backgrounds' && property.id === 'background-color') {
        return <div style={{ backgroundColor: selectedValue }} className="w-full h-32 rounded border shadow-inner flex items-center justify-center font-bold">Preview Area</div>
    }

    if (property.category === 'Borders') {
        return <div style={{ [property.name]: selectedValue, borderStyle: 'solid', borderWidth: '4px', borderColor: '#3b82f6' }} className="w-full h-32 bg-slate-50 flex items-center justify-center font-bold">Preview Area</div>
    }

    if (property.category === 'Effects') {
        return <div style={{ [property.name]: selectedValue }} className="w-32 h-32 bg-blue-500 rounded-lg mx-auto flex items-center justify-center text-white font-bold">Box</div>
    }

    return <div className="p-8 bg-blue-500 text-white rounded-lg shadow-md inline-block">Sample Element</div>;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-3">
        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            {property.category}
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">{property.name}</h2>
        <p className="text-xl text-muted-foreground max-w-2xl">{property.description}</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase">Select Value</h3>
        <div className="flex flex-wrap gap-2">
            {property.values.map((value) => (
            <Button
                key={value}
                variant={selectedValue === value ? "default" : "outline"}
                onClick={() => setSelectedValue(value)}
                className={cn(
                    "capitalize transition-all",
                    selectedValue === value && "ring-2 ring-primary ring-offset-2"
                )}
            >
                {value}
            </Button>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Interactive Preview
            </h3>
            <div className="p-12 bg-slate-100 border rounded-2xl flex items-center justify-center min-h-[350px] overflow-hidden group">
                <div 
                    style={getDemoStyles()} 
                    className="transition-all duration-500 ease-in-out shadow-xl"
                >
                    {renderChildren()}
                </div>
            </div>
        </div>

        <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                CSS Output
            </h3>
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative p-6 bg-zinc-950 rounded-xl text-zinc-100 font-mono text-base leading-relaxed overflow-x-auto shadow-2xl">
                    <pre>
                    <code>{`.element {
  ${property.name}: ${selectedValue};${property.category === 'Flexbox' ? '\n  display: flex;' : ''}${property.category === 'Grid' ? '\n  display: grid;' : ''}
}`}</code>
                    </pre>
                </div>
            </div>
            <p className="text-sm text-muted-foreground italic">
                Tip: Copy the code above to use it in your project.
            </p>
        </div>
      </div>
    </div>
  );
}
