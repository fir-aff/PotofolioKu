<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProfileSettingResource\Pages;
use App\Models\ProfileSetting;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class ProfileSettingResource extends Resource
{
    protected static ?string $model = ProfileSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-user-circle';

    protected static ?string $navigationLabel = 'Profile & Site Settings';

    protected static ?string $navigationGroup = 'Pengaturan & Master Data';

    protected static ?string $modelLabel = 'Profile Setting';

    protected static ?string $pluralModelLabel = 'Profile Settings';

    protected static ?int $navigationSort = 1;

    public static function canCreate(): bool
    {
        return ! ProfileSetting::query()->exists();
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Section::make('Identitas & Hero')
                    ->description('Informasi utama yang tampil di bagian Hero, Navbar, dan Footer.')
                    ->columns(2)
                    ->schema([
                        TextInput::make('full_name')
                            ->label('Nama Lengkap')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('brand_name')
                            ->label('Nama Brand (Navbar / Footer)')
                            ->placeholder('Portfolio.CMS')
                            ->maxLength(255),
                        TextInput::make('role_title')
                            ->label('Role / Jabatan')
                            ->placeholder('Senior Fullstack Developer')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('hero_headline')
                            ->label('Headline Hero')
                            ->required()
                            ->maxLength(255),
                        Textarea::make('hero_description')
                            ->label('Deskripsi Hero')
                            ->required()
                            ->rows(4)
                            ->columnSpanFull(),
                    ]),

                Section::make('Status & Spesialisasi')
                    ->columns(2)
                    ->schema([
                        Toggle::make('is_open_to_work')
                            ->label('Status Open to Work')
                            ->default(true)
                            ->inline(false),
                        TextInput::make('open_to_work_text')
                            ->label('Teks Badge Status')
                            ->default('Open to Work')
                            ->required()
                            ->maxLength(100),
                        TagsInput::make('specializations')
                            ->label('Spesialisasi')
                            ->placeholder('Tambah spesialisasi lalu tekan Enter')
                            ->suggestions([
                                'Web Development',
                                'Cybersecurity',
                                'UI/UX Design',
                                'Networking',
                                'Cloud Architecture',
                            ])
                            ->columnSpanFull(),
                    ]),

                Section::make('Bahasa Inggris (Opsional)')
                    ->description('Opsional: isi jika ingin menampilkan versi Bahasa Inggris. Jika dikosongkan, frontend otomatis fallback ke teks utama.')
                    ->columns(2)
                    ->collapsible()
                    ->schema([
                        TextInput::make('role_title_en')
                            ->label('Role / Jabatan (EN)')
                            ->placeholder('Senior Fullstack Developer')
                            ->maxLength(255),
                        TextInput::make('open_to_work_text_en')
                            ->label('Teks Badge Status (EN)')
                            ->placeholder('Open to Work')
                            ->maxLength(100),
                        TextInput::make('hero_headline_en')
                            ->label('Headline Hero (EN)')
                            ->maxLength(255)
                            ->columnSpanFull(),
                        Textarea::make('hero_description_en')
                            ->label('Deskripsi Hero (EN)')
                            ->rows(4)
                            ->columnSpanFull(),
                    ]),

                Section::make('Foto Profil & CV')
                    ->description('Upload foto portrait berlatar transparan (PNG/WebP) dan file CV dalam format PDF.')
                    ->columns(2)
                    ->schema([
                        FileUpload::make('avatar_url')
                            ->label('Foto Profil')
                            ->image()
                            ->disk('public')
                            ->directory('profile')
                            ->acceptedFileTypes(['image/png', 'image/jpeg', 'image/webp'])
                            ->maxSize(5120)
                            ->imagePreviewHeight('180')
                            ->openable()
                            ->downloadable()
                            ->helperText('Disarankan PNG/WebP transparan setengah badan (maks. 5MB).'),
                        FileUpload::make('cv_url')
                            ->label('File CV (PDF)')
                            ->disk('public')
                            ->directory('cv')
                            ->acceptedFileTypes(['application/pdf'])
                            ->maxSize(10240)
                            ->openable()
                            ->downloadable()
                            ->helperText('Hanya menerima file .pdf (maks. 10MB).'),
                    ]),

                Section::make('Tautan Sosial & Kontak')
                    ->columns(3)
                    ->schema([
                        TextInput::make('github_url')
                            ->label('GitHub URL')
                            ->url()
                            ->placeholder('https://github.com/username')
                            ->maxLength(255),
                        TextInput::make('linkedin_url')
                            ->label('LinkedIn URL')
                            ->url()
                            ->placeholder('https://linkedin.com/in/username')
                            ->maxLength(255),
                        TextInput::make('email')
                            ->label('Email Kontak')
                            ->email()
                            ->placeholder('hello@domain.com')
                            ->maxLength(255),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('avatar_url')
                    ->label('Foto')
                    ->disk('public')
                    ->circular(),
                TextColumn::make('full_name')
                    ->label('Nama')
                    ->searchable(),
                TextColumn::make('role_title')
                    ->label('Role'),
                IconColumn::make('is_open_to_work')
                    ->label('Open to Work')
                    ->boolean(),
                TextColumn::make('updated_at')
                    ->label('Terakhir Diperbarui')
                    ->dateTime()
                    ->sortable(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ]);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProfileSettings::route('/'),
            'create' => Pages\CreateProfileSetting::route('/create'),
            'edit' => Pages\EditProfileSetting::route('/{record}/edit'),
        ];
    }
}
