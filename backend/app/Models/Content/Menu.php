<?php

namespace App\Models\Content;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Cviebrock\EloquentSluggable\Sluggable;
use Dyrynda\Database\Support\CascadeSoftDeletes;

class Menu extends Model
{
    use HasFactory, SoftDeletes , Sluggable , CascadeSoftDeletes;

    protected $guarded = ['id' , 'slug'];

      protected $cascadeDeletes = ['children'];

     public function sluggable(): array
    {
        return [
            'slug' => [
                'source' => 'title'
            ]
        ];
    }

    public function children(){
        return $this->hasMany($this , 'parent_id');
    }

    public function parent(){
        return $this->hasOne($this , 'parent_id');
    }
}
