<?php

declare(strict_types=1);

namespace App\Models;

use App\Enum\ReportStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $user_email
 * @property ReportStatus $status
 * @property string|null $file_path
 * @property string|null $error_message
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Report extends Model
{
    protected $fillable = [
        'user_email',
        'status',
        'file_path',
        'error_message',
    ];

    protected $attributes = [
        'status' => ReportStatus::PENDING->value,
    ];

    protected function casts(): array
    {
        return [
            'status' => ReportStatus::class,
        ];
    }
}
