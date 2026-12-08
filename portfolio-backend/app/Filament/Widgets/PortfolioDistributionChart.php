<?php

namespace App\Filament\Widgets;

use App\Models\ProjectCategory;
use App\Models\Skill;
use Filament\Widgets\ChartWidget;

class PortfolioDistributionChart extends ChartWidget
{
    protected static ?int $sort = 3;

    protected int|string|array $columnSpan = 'full';

    protected static ?string $maxHeight = '280px';

    public ?string $filter = 'projects';

    public function getHeading(): ?string
    {
        return $this->filter === 'skills'
            ? 'Distribusi Skill per Kategori'
            : 'Distribusi Proyek per Kategori';
    }

    protected function getFilters(): ?array
    {
        return [
            'projects' => 'Proyek per Kategori',
            'skills' => 'Skill per Kategori',
        ];
    }

    protected function getData(): array
    {
        $palette = [
            'rgba(245, 158, 11, 0.85)',
            'rgba(59, 130, 246, 0.85)',
            'rgba(16, 185, 129, 0.85)',
            'rgba(139, 92, 246, 0.85)',
            'rgba(236, 72, 153, 0.85)',
            'rgba(20, 184, 166, 0.85)',
        ];

        if ($this->filter === 'skills') {
            $rows = Skill::query()
                ->selectRaw('category, COUNT(*) as total')
                ->groupBy('category')
                ->orderByDesc('total')
                ->get();

            $labels = $rows->pluck('category')->map(fn ($label) => $label ?: 'Lainnya')->all();
            $data = $rows->pluck('total')->map(fn ($count) => (int) $count)->all();
            $datasetLabel = 'Jumlah Skill';
        } else {
            $rows = ProjectCategory::query()
                ->withCount('projects')
                ->orderByDesc('projects_count')
                ->get();

            $labels = $rows->pluck('name')->all();
            $data = $rows->pluck('projects_count')->map(fn ($count) => (int) $count)->all();
            $datasetLabel = 'Jumlah Proyek';
        }

        $colors = array_map(
            fn (int $index): string => $palette[$index % count($palette)],
            array_keys($labels)
        );

        return [
            'datasets' => [
                [
                    'label' => $datasetLabel,
                    'data' => $data,
                    'backgroundColor' => $colors,
                    'borderRadius' => 6,
                ],
            ],
            'labels' => $labels,
        ];
    }

    protected function getType(): string
    {
        return 'bar';
    }

    protected function getOptions(): array
    {
        return [
            'plugins' => [
                'legend' => [
                    'display' => false,
                ],
            ],
            'scales' => [
                'y' => [
                    'beginAtZero' => true,
                    'ticks' => [
                        'precision' => 0,
                        'stepSize' => 1,
                    ],
                ],
            ],
        ];
    }
}
