<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use App\Models\Advertise\Advertisement;
use App\Models\Advertise\AdvertisementNote;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'mobile',
        'mobile_verified_at',
        'city_id',
        'email_verified_at'

    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function advertisements(){
        return $this->hasMany(Advertisement::class);
    }

    public function favoriteAdvertisements(){
        return $this->belongsToMany(Advertisement::class)->withTimestamps();
    }

    public function advertisementNotes(){
        return $this->hasMany(AdvertisementNote::class);
    }

    public function viewedAdvertisements(){
        return $this->belongsToMany(Advertisement::class, 'advertisement_view_history')->withTimestamps();
    }
}
