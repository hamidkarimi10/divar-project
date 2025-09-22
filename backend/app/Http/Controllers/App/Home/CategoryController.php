<?php

namespace App\Http\Controllers\App\Home;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\App\CategoryCollection;
use App\Models\Advertise\Category;

class CategoryController extends Controller
{
    public function index(){
        return new CategoryCollection(Category::whereNull('parent_id')->get());
    }
}
