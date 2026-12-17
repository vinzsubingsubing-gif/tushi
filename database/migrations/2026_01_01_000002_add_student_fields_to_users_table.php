<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'course')) {
                $table->string('course')->default('Information Technology')->after('password');
            }
            if (! Schema::hasColumn('users', 'year_level')) {
                $table->string('year_level')->default('4th Year')->after('course');
            }
            if (! Schema::hasColumn('users', 'bio')) {
                $table->text('bio')->nullable()->after('year_level');
            }
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $columns = array_filter(['course', 'year_level', 'bio'], fn ($col) => Schema::hasColumn('users', $col));
            if (! empty($columns)) {
                $table->dropColumn($columns);
            }
        });
    }
};
