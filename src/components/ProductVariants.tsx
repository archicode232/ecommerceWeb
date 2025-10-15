import { useState } from 'react';
import { Badge } from './ui/badge';
import { Label } from './ui/label';

export interface ProductVariant {
  type: 'color' | 'size' | 'material';
  options: {
    value: string;
    label: string;
    available: boolean;
    colorHex?: string;
  }[];
}

interface ProductVariantsProps {
  variants: ProductVariant[];
  selectedVariants: Record<string, string>;
  onVariantChange: (type: string, value: string) => void;
}

export function ProductVariants({
  variants,
  selectedVariants,
  onVariantChange,
}: ProductVariantsProps) {
  if (variants.length === 0) return null;

  return (
    <div className="space-y-4">
      {variants.map((variant) => (
        <div key={variant.type}>
          <Label className="mb-2 block capitalize">
            {variant.type}
            {selectedVariants[variant.type] && (
              <span className="ml-2 text-gray-600">
                - {variant.options.find(o => o.value === selectedVariants[variant.type])?.label}
              </span>
            )}
          </Label>

          <div className="flex flex-wrap gap-2">
            {variant.type === 'color' ? (
              // Color swatches
              variant.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => option.available && onVariantChange(variant.type, option.value)}
                  disabled={!option.available}
                  className={`relative w-10 h-10 rounded-full border-2 transition-all ${
                    selectedVariants[variant.type] === option.value
                      ? 'border-blue-600 scale-110'
                      : 'border-gray-300'
                  } ${!option.available ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'}`}
                  style={{ backgroundColor: option.colorHex }}
                  title={option.label}
                >
                  {!option.available && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-0.5 bg-red-500 rotate-45" />
                    </div>
                  )}
                </button>
              ))
            ) : (
              // Regular badges for size/material
              variant.options.map((option) => (
                <Badge
                  key={option.value}
                  variant={
                    selectedVariants[variant.type] === option.value ? 'default' : 'outline'
                  }
                  className={`cursor-pointer px-4 py-2 ${
                    !option.available
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-blue-100 hover:border-blue-600'
                  }`}
                  onClick={() => option.available && onVariantChange(variant.type, option.value)}
                >
                  {option.label}
                  {!option.available && <span className="ml-1 text-xs">(Out of Stock)</span>}
                </Badge>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
