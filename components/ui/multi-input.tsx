'use client'

import { X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface MultiInputProps {
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
}

export function MultiInput({ value, onChange, placeholder }: MultiInputProps) {
  const [currentValue, setCurrentValue] = useState('')

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (currentValue.trim()) {
        onChange([...value, currentValue.trim()])
        setCurrentValue('')
      }
    }
  }

  const handleAdd = () => {
    if (currentValue.trim()) {
      onChange([...value, currentValue.trim()])
      setCurrentValue('')
    }
  }

  const handleRemove = (index: number) => {
    onChange(value.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          value={currentValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrentValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
        />
        <Button type="button" onClick={handleAdd}>
          Adicionar
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {value.map((item, index) => (
          <span
            key={index}
            className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm"
          >
            {item}
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  )
} 