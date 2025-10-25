import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Checkbox } from './ui/checkbox';
import { Card } from './ui/card';

interface FiltersProps {
  filters: {
    semester: string;
    weeklyHours: number[];
    assignmentDensity: number[];
    examWeight: number[];
    prerequisitesMet: boolean;
  };
  onFiltersChange: (filters: any) => void;
}

export function CourseFilters({ filters, onFiltersChange }: FiltersProps) {
  return (
    <Card className="p-4 space-y-6 sticky top-24">
      <div>
        <h3 className="text-gray-900 mb-4">Filter Conditions</h3>
      </div>

      {/* Semester */}
      <div className="space-y-2">
        <Label>Offering Semester</Label>
        <Select 
          value={filters.semester} 
          onValueChange={(value) => onFiltersChange({ ...filters, semester: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="S1">Semester 1</SelectItem>
            <SelectItem value="S2">Semester 2</SelectItem>
            <SelectItem value="Summer">Summer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Weekly Hours */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Weekly Hours</Label>
          <span className="text-sm text-gray-600">
            {filters.weeklyHours[0]}h - {filters.weeklyHours[1]}h
          </span>
        </div>
        <Slider
          min={0}
          max={40}
          step={5}
          value={filters.weeklyHours}
          onValueChange={(value) => onFiltersChange({ ...filters, weeklyHours: value })}
        />
      </div>

      {/* Assignment Density */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Assignment Density</Label>
          <span className="text-sm text-gray-600">
            {filters.assignmentDensity[0]} - {filters.assignmentDensity[1]} ⭐
          </span>
        </div>
        <Slider
          min={0}
          max={5}
          step={1}
          value={filters.assignmentDensity}
          onValueChange={(value) => onFiltersChange({ ...filters, assignmentDensity: value })}
        />
      </div>

      {/* Exam Weight */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Exam Weight</Label>
          <span className="text-sm text-gray-600">
            {filters.examWeight[0]}% - {filters.examWeight[1]}%
          </span>
        </div>
        <Slider
          min={0}
          max={100}
          step={10}
          value={filters.examWeight}
          onValueChange={(value) => onFiltersChange({ ...filters, examWeight: value })}
        />
      </div>

      {/* Prerequisites Met */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="prereqs"
          checked={filters.prerequisitesMet}
          onCheckedChange={(checked) => 
            onFiltersChange({ ...filters, prerequisitesMet: checked })
          }
        />
        <Label htmlFor="prereqs" className="cursor-pointer">
          Only show courses with prerequisites met
        </Label>
      </div>
    </Card>
  );
}
