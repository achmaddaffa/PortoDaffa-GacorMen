<?php

namespace Tests\Feature;

use App\Models\Profile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CvUploadTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('local');
    }

    private function payload(array $extra = []): array
    {
        return array_merge([
            'full_name' => 'Achmad Daffa',
            'headline' => 'Mechanical Engineering Student',
            'bio_summary' => 'Bio',
            'university' => 'UGM',
            'study_program' => 'D4',
            'semester' => 'Semester 5',
            'focus_area' => 'Piping',
            'internship_seeking' => 'Oil & Gas',
            'email' => 'a@b.c',
            'location' => 'Karanganyar',
        ], $extra);
    }

    private function profileWithCv(): Profile
    {
        Storage::disk('local')->put('cv/lama.pdf', '%PDF-1.4 lama');

        return Profile::create([
            'id' => 1,
            'full_name' => 'Achmad Daffa',
            'headline' => 'x',
            'email' => 'a@b.c',
            'resume_path' => 'cv/lama.pdf',
        ]);
    }

    public function test_admin_dapat_mengganti_cv_dan_file_lama_terhapus(): void
    {
        $this->profileWithCv();

        $this->actingAs(User::factory()->create())
            ->post('/admin/profile-setting', $this->payload([
                'cv' => UploadedFile::fake()->createWithContent('cv.pdf', '%PDF-1.4 baru'),
            ]))
            ->assertSessionHasNoErrors();

        Storage::disk('local')->assertExists(Profile::first()->resume_path);
        Storage::disk('local')->assertMissing('cv/lama.pdf');
        $this->assertSame('%PDF-1.4 baru', $this->get('/cv/file')->assertOk()->streamedContent());
        $this->get('/cv/file/download')->assertOk()->assertDownload('CV-achmad-daffa.pdf');
    }

    public function test_menghapus_cv_kembali_ke_pdf_bawaan(): void
    {
        $this->profileWithCv();

        $this->actingAs(User::factory()->create())
            ->post('/admin/profile-setting', $this->payload(['remove_cv' => true]))
            ->assertSessionHasNoErrors();

        $this->assertNull(Profile::first()->resume_path);
        Storage::disk('local')->assertMissing('cv/lama.pdf');
        $this->get('/cv/file')->assertOk()->assertHeader('Content-Type', 'application/pdf');
    }

    public function test_file_selain_pdf_ditolak_dan_resume_path_tidak_bisa_diisi_manual(): void
    {
        $this->profileWithCv();
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post('/admin/profile-setting', $this->payload(['cv' => UploadedFile::fake()->image('cv.jpg')]))
            ->assertSessionHasErrors('cv');

        $this->actingAs($user)
            ->post('/admin/profile-setting', $this->payload(['resume_path' => 'avatars/rahasia.jpg']));

        $this->assertSame('cv/lama.pdf', Profile::first()->resume_path);
    }

    public function test_tamu_tidak_bisa_mengunggah_cv(): void
    {
        $this->post('/admin/profile-setting', $this->payload())->assertRedirect('/login');
    }
}
