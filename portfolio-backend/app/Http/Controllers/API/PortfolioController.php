<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\Experience;
use App\Models\Message;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\Skill;
use Illuminate\Http\Request;

class PortfolioController extends Controller
{
    /**
     * Display a listing of projects.
     * Supports filtering by category and is_featured status.
     */
    public function projects(Request $request)
    {
        $query = Project::with('projectCategory');

        if ($request->has('category') && $request->query('category') !== '') {
            $category = $request->query('category');
            $query->where(function ($q) use ($category) {
                $q->whereHas('projectCategory', fn ($catQuery) => $catQuery->where('name', $category))
                  ->orWhere('category', $category);
            });
        }

        if ($request->has('featured')) {
            $featured = filter_var($request->query('featured'), FILTER_VALIDATE_BOOLEAN);
            $query->where('is_featured', $featured);
        }

        $projects = $query->orderBy('is_featured', 'desc')
                          ->orderBy('created_at', 'desc')
                          ->get()
                          ->map(fn (Project $project) => $this->formatProject($project));

        return response()->json($projects);
    }

    /**
     * Display a listing of project categories.
     */
    public function projectCategories()
    {
        $categories = ProjectCategory::orderBy('id')->get(['id', 'name']);

        return response()->json($categories);
    }

    /**
     * Display the specified project detail.
     */
    public function projectDetail($slug)
    {
        $project = Project::with('projectCategory')->where('slug', $slug)->first();

        if (!$project) {
            return response()->json([
                'message' => 'Project not found'
            ], 404);
        }

        return response()->json($this->formatProject($project));
    }

    private function formatProject(Project $project): array
    {
        return [
            'id' => $project->id,
            'title' => $project->title,
            'title_en' => $project->title_en,
            'slug' => $project->slug,
            'category' => $project->projectCategory?->name ?? $project->category ?? 'Lainnya',
            'short_description' => $project->short_description,
            'short_description_en' => $project->short_description_en,
            'content' => $project->content,
            'content_en' => $project->content_en,
            'image_url' => $project->image_url,
            'github_url' => $project->github_url,
            'live_url' => $project->live_url,
            'is_featured' => (bool) $project->is_featured,
            'created_at' => $project->created_at,
            'updated_at' => $project->updated_at,
        ];
    }

    /**
     * Display a listing of experiences ordered by newest first.
     */
    public function experiences()
    {
        $experiences = Experience::with('experienceType')
                                 ->orderBy('start_date', 'desc')
                                 ->orderBy('end_date', 'desc')
                                 ->get()
                                 ->map(function (Experience $experience) {
                                     return [
                                         'id' => $experience->id,
                                         'title_role' => $experience->title_role,
                                         'title_role_en' => $experience->title_role_en,
                                         'company_organization' => $experience->company_organization,
                                         'start_date' => $experience->start_date,
                                         'end_date' => $experience->end_date,
                                         'description' => $experience->description,
                                         'description_en' => $experience->description_en,
                                         'type' => $experience->experienceType?->name ?? $experience->type ?? 'Lainnya',
                                         'type_color' => $experience->experienceType?->color ?? 'blue',
                                     ];
                                 });

        return response()->json($experiences);
    }

    /**
     * Display a listing of skills.
     */
    public function skills()
    {
        $skills = Skill::orderBy('category')
                       ->orderBy('name')
                       ->get();

        return response()->json($skills);
    }

    /**
     * Display a listing of achievements ordered by newest first.
     */
    public function achievements()
    {
        $achievements = Achievement::orderBy('date_received', 'desc')->get();

        return response()->json($achievements);
    }

    /**
     * Display the primary profile / site settings.
     */
    public function profile()
    {
        $profile = ProfileSetting::query()->first();

        if (! $profile) {
            return response()->json([
                'message' => 'Profile settings not found',
            ], 404);
        }

        return response()->json([
            'id' => $profile->id,
            'full_name' => $profile->full_name,
            'brand_name' => $profile->brand_name,
            'role_title' => $profile->role_title,
            'role_title_en' => $profile->role_title_en,
            'hero_headline' => $profile->hero_headline,
            'hero_headline_en' => $profile->hero_headline_en,
            'hero_description' => $profile->hero_description,
            'hero_description_en' => $profile->hero_description_en,
            'is_open_to_work' => (bool) $profile->is_open_to_work,
            'open_to_work_text' => $profile->open_to_work_text,
            'open_to_work_text_en' => $profile->open_to_work_text_en,
            'specializations' => $profile->specializations ?? [],
            'avatar_url' => $profile->avatar_url,
            'cv_url' => $profile->cv_url,
            'github_url' => $profile->github_url,
            'linkedin_url' => $profile->linkedin_url,
            'email' => $profile->email,
        ]);
    }

    /**
     * Store a new contact message.
     */
    public function storeMessage(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $contactMessage = Message::create([
            ...$validated,
            'is_read' => false,
        ]);

        return response()->json([
            'message' => 'Pesan berhasil dikirim!',
            'data' => $contactMessage,
        ], 201);
    }
}
