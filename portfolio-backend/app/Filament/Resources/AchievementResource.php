<?php

namespace App\Filament\Resources;

use App\Filament\Resources\AchievementResource\Pages;
use App\Models\Achievement;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class AchievementResource extends Resource
{
    protected static ?string $model = Achievement::class;

    protected static ?string $navigationIcon = 'heroicon-o-trophy';

    protected static ?string $navigationGroup = 'Portofolio';

    protected static ?int $navigationSort = 4;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                TextInput::make('title')
                    ->required()
                    ->maxLength(255),
                TextInput::make('issuer')
                    ->required()
                    ->maxLength(255),
                DatePicker::make('date_received')
                    ->required(),
                Section::make('Bahasa Inggris (Opsional)')
                    ->description('Opsional: isi jika ingin menampilkan versi Bahasa Inggris. Jika dikosongkan, frontend otomatis fallback ke teks utama.')
                    ->columns(2)
                    ->collapsible()
                    ->schema([
                        TextInput::make('title_en')
                            ->label('Judul Penghargaan / Sertifikat (EN)')
                            ->maxLength(255),
                        TextInput::make('issuer_en')
                            ->label('Penerbit / Penyelenggara (EN)')
                            ->maxLength(255),
                    ]),
                Section::make('Bukti Sertifikat / Penghargaan')
                    ->description('Opsional: upload file sertifikat (gambar/PDF) dan/atau tambahkan tautan kredensial eksternal.')
                    ->schema([
                        FileUpload::make('certificate_file')
                            ->label('Upload File Sertifikat (Gambar / PDF)')
                            ->disk('public')
                            ->directory('achievements')
                            ->acceptedFileTypes([
                                'image/png',
                                'image/jpeg',
                                'image/webp',
                                'application/pdf',
                            ])
                            ->maxSize(5120)
                            ->openable()
                            ->downloadable()
                            ->helperText('Mendukung PNG, JPG, WEBP, atau PDF (maks. 5MB).')
                            ->columnSpanFull(),
                        TextInput::make('credential_url')
                            ->label('Link Kredensial / Bukti Eksternal')
                            ->url()
                            ->maxLength(255)
                            ->placeholder('https://...')
                            ->helperText('Opsional: URL verifikasi resmi (Dicoding, Credly, Coursera) atau link Google Drive.')
                            ->columnSpanFull(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('issuer')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('date_received')
                    ->date()
                    ->sortable(),
                TextColumn::make('certificate_file')
                    ->label('Bukti File')
                    ->formatStateUsing(fn (?string $state): string => $state ? (str_ends_with(strtolower($state), '.pdf') ? 'PDF' : 'Gambar') : '—')
                    ->badge()
                    ->color(fn (?string $state): string => $state ? 'success' : 'gray'),
                TextColumn::make('credential_url')
                    ->label('Link')
                    ->formatStateUsing(fn (?string $state): string => $state ? 'Ada' : '—')
                    ->badge()
                    ->color(fn (?string $state): string => $state ? 'info' : 'gray'),
            ])
            ->defaultSort('date_received', 'desc')
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListAchievements::route('/'),
            'create' => Pages\CreateAchievement::route('/create'),
            'edit' => Pages\EditAchievement::route('/{record}/edit'),
        ];
    }
}
