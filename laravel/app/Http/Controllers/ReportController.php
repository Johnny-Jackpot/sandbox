<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\ReportResource;
use App\Models\Report;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('reports/index', [
            'reports' => Report::query()
                               ->latest()
                               ->take(10)
                               ->get(['id', 'user_email', 'status', 'file_path', 'error_message', 'created_at']),
        ]);
    }

    public function store(Request $request): JsonResource
    {
        $report = Report::query()->create([
            'user_email' => 'test1@example.com',
        ]);

        return ReportResource::make($report);
    }

    public function show(Report $report): JsonResource
    {
        return ReportResource::make($report);
    }
}
