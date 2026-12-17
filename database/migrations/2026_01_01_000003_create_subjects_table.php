<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('subjects')) {
            Schema::create('subjects', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->string('code', 30);
                $table->string('title', 150);
                $table->string('instructor', 100)->nullable();
                $table->string('schedule', 100)->nullable();
                $table->unsignedTinyInteger('units')->default(3);
                $table->string('status', 20)->default('enrolled'); // enrolled, completed, dropped
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('subjects');
    }
};
