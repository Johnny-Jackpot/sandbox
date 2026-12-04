<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\ReportResource;
use App\Models\Report;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReportController extends Controller
{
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
